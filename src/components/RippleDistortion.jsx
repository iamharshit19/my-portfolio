import { useEffect, useRef, useState } from 'react';

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const MAX_RIPPLES = 16;

const FRAGMENT_SHADER = `
  precision mediump float;

  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uStrength;
  uniform float uFrequency;
  uniform float uSpeed;
  uniform float uBrushPx;
  uniform float uIsDark; // 1.0 = dark theme, 0.0 = light theme
  uniform vec4 uRipples[${MAX_RIPPLES}]; // xy = uv, z = startTime, w = intensity

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    float minDim = min(uResolution.x, uResolution.y);
    float brushRadius = max(uBrushPx / max(minDim, 1.0), 0.07);

    vec2 totalDisp = vec2(0.0);
    float crest = 0.0;
    float ringGlow = 0.0;

    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 r = uRipples[i];
      if (r.w <= 0.001) continue;

      float age = uTime - r.z;
      if (age < 0.0 || age > 2.6) continue;

      float progress = age / 2.6;
      vec2 diff = (vUv - r.xy) * aspect;
      float dist = length(diff);

      float maxRadius = brushRadius * (1.35 + age * uSpeed * 1.65);
      float envelope = exp(-dist * dist / max(maxRadius * maxRadius, 0.0001));
      float frontDist = abs(dist - age * uSpeed * 0.34);
      float front = smoothstep(brushRadius * 0.95, 0.0, frontDist);
      float decay = (1.0 - progress) * (1.0 - progress) * smoothstep(0.0, 0.05, age);

      float phase = dist * uFrequency - age * uSpeed * 10.0;
      float wave = sin(phase);
      float slope = cos(phase);
      vec2 dir = dist > 0.0001 ? diff / dist : vec2(0.0);

      float amp = wave * (envelope * 0.7 + front * 0.6) * decay * r.w;
      totalDisp += (dir / aspect) * amp * uStrength;

      // Specular crest & crisp concentric ring glint
      float spec = max(slope, 0.0) * (front * 0.75 + envelope * 0.35) * decay * r.w;
      crest += spec;
      ringGlow += smoothstep(0.018, 0.0, frontDist) * decay * r.w;
    }

    // Displaced pixel coordinates for crisp architectural grid + dot matrix
    vec2 warpedPx = (vUv + totalDisp) * uResolution;
    float cell = 44.0;
    vec2 gridUv = fract(warpedPx / cell);
    vec2 distToLine = min(gridUv, 1.0 - gridUv) * cell;

    // Hairline grid lines (anti-aliased 1px)
    float line = 1.0 - smoothstep(0.0, 1.25, min(distToLine.x, distToLine.y));

    // Slightly brighter intersection dots
    float cornerDist = length(distToLine);
    float dot = 1.0 - smoothstep(1.0, 2.2, cornerDist);

    // Subtle secondary diagonal interference along active ripples
    vec3 darkBg = vec3(0.039, 0.039, 0.039);   // #0A0A0A
    vec3 lightBg = vec3(0.980, 0.980, 0.980);  // #FAFAFA

    // Dark theme: bright silver-white grid & subtle liquid crests on obsidian
    float darkPattern = line * 0.065 + dot * 0.13;
    float darkEnergy = clamp(crest * 0.09 + ringGlow * 0.12, 0.0, 0.24);
    float darkLineBoost = line * clamp(crest * 0.30 + ringGlow * 0.35, 0.0, 0.45);
    vec3 darkColor = darkBg + vec3(darkPattern + darkEnergy + darkLineBoost);

    // Light theme: crisp charcoal-ink grid & soft water troughs on paper
    float lightPattern = line * 0.055 + dot * 0.12;
    float lightEnergy = clamp(crest * 0.05 + ringGlow * 0.07, 0.0, 0.14);
    float lightLineBoost = line * clamp(crest * 0.24 + ringGlow * 0.28, 0.0, 0.38);
    vec3 lightColor = lightBg - vec3(lightPattern + lightEnergy + lightLineBoost);

    vec3 color = mix(lightColor, darkColor, uIsDark);
    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function RippleDistortion({
  theme = 'dark',
  pointerSize = 155,
  strength = 0.03,
  frequency = 26,
  speed = 1.0,
  mode = 'both', // 'hover' | 'click' | 'both'
  eventTargetRef,
  className = '',
}) {
  const canvasRef = useRef(null);
  const isDarkRef = useRef(theme === 'dark' ? 1.0 : 0.0);
  const triggerRenderRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  // Instant theme switch with zero WebGL context rebuild
  useEffect(() => {
    isDarkRef.current = theme === 'dark' ? 1.0 : 0.0;
    triggerRenderRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallback(true);
      return;
    }

    const gl =
      canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'default' }) ||
      canvas.getContext('experimental-webgl');

    if (!gl) {
      setFallback(true);
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      resolution: gl.getUniformLocation(program, 'uResolution'),
      time: gl.getUniformLocation(program, 'uTime'),
      strength: gl.getUniformLocation(program, 'uStrength'),
      frequency: gl.getUniformLocation(program, 'uFrequency'),
      speed: gl.getUniformLocation(program, 'uSpeed'),
      brushPx: gl.getUniformLocation(program, 'uBrushPx'),
      isDark: gl.getUniformLocation(program, 'uIsDark'),
      ripples: gl.getUniformLocation(program, 'uRipples[0]'),
    };

    gl.uniform1f(uniforms.strength, strength);
    gl.uniform1f(uniforms.frequency, frequency);
    gl.uniform1f(uniforms.speed, speed);
    gl.uniform1f(uniforms.brushPx, pointerSize);
    gl.uniform1f(uniforms.isDark, isDarkRef.current);

    const rippleData = new Float32Array(MAX_RIPPLES * 4);
    let writeIdx = 0;
    let rafId = null;
    let lastSpawn = 0;
    let lastX = -1;
    let lastY = -1;
    let disposed = false;

    const startTime = performance.now();
    const nowSec = () => (performance.now() - startTime) * 0.001;

    const renderFrame = () => {
      rafId = null;
      if (disposed) return;

      const t = nowSec();
      let hasActive = false;
      for (let i = 0; i < MAX_RIPPLES; i++) {
        const offset = i * 4;
        if (rippleData[offset + 3] > 0.001) {
          if (t - rippleData[offset + 2] < 2.6) {
            hasActive = true;
          } else {
            rippleData[offset + 3] = 0;
          }
        }
      }

      gl.uniform1f(uniforms.time, t);
      gl.uniform1f(uniforms.isDark, isDarkRef.current);
      gl.uniform4fv(uniforms.ripples, rippleData);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (hasActive) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const scheduleRender = () => {
      if (rafId === null && !disposed) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    triggerRenderRef.current = scheduleRender;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uniforms.resolution, rect.width || 1, rect.height || 1);
      scheduleRender();
    };

    const pushRipple = (clientX, clientY, intensity) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const u = (clientX - rect.left) / rect.width;
      const v = 1.0 - (clientY - rect.top) / rect.height;
      if (u < 0 || u > 1 || v < 0 || v > 1) return;

      const offset = writeIdx * 4;
      rippleData[offset] = u;
      rippleData[offset + 1] = v;
      rippleData[offset + 2] = nowSec();
      rippleData[offset + 3] = intensity;
      writeIdx = (writeIdx + 1) % MAX_RIPPLES;
      scheduleRender();
    };

    const onPointerMove = (e) => {
      if (mode !== 'hover' && mode !== 'both') return;
      const t = performance.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (t - lastSpawn < 75 || (lastX >= 0 && dx * dx + dy * dy < 220)) return;
      lastSpawn = t;
      lastX = e.clientX;
      lastY = e.clientY;
      pushRipple(e.clientX, e.clientY, 0.48);
    };

    const onPointerDown = (e) => {
      if (mode !== 'click' && mode !== 'both') return;
      pushRipple(e.clientX, e.clientY, 0.9);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // Subtle welcome ripple near center on load
    const rect = canvas.getBoundingClientRect();
    pushRipple(rect.left + rect.width * 0.5, rect.top + rect.height * 0.48, 0.65);

    const target = eventTargetRef?.current || canvas;
    target.addEventListener('pointermove', onPointerMove, { passive: true });
    target.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      disposed = true;
      triggerRenderRef.current = null;
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
      target.removeEventListener('pointermove', onPointerMove);
      target.removeEventListener('pointerdown', onPointerDown);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [pointerSize, strength, frequency, speed, mode, eventTargetRef]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className={`h-full w-full ${className}`}
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.06) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}
