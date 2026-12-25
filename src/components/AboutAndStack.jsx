import {
  FiCpu,
  FiDatabase,
  FiEye,
  FiGlobe,
  FiLayers,
  FiRadio,
  FiRepeat,
  FiSmartphone,
  FiZap,
} from 'react-icons/fi';
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGooglegemini,
  SiJavascript,
  SiKeras,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTensorflow,
  SiTypescript,
} from 'react-icons/si';
import { education, profile, skillCategories } from '../data/portfolio';

const iconMap = {
  'LLM Applications': FiCpu,
  'AI Agents': FiZap,
  'RAG Pipelines': FiLayers,
  'Gemini API': SiGooglegemini,
  'BLIP / CLIP': FiEye,
  TensorFlow: SiTensorflow,
  Keras: SiKeras,
  Python: SiPython,
  FastAPI: SiFastapi,
  Flask: SiFlask,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'REST APIs': FiGlobe,
  WebSockets: FiRadio,
  'CEX / DEX': FiRepeat,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  'React.js': SiReact,
  'Next.js': SiNextdotjs,
  'React Native': FiSmartphone,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  SQL: FiDatabase,
  Docker: SiDocker,
  Linux: SiLinux,
  Git: SiGit,
};

export default function AboutAndStack() {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
      <div>
        <p className="max-w-prose font-sans text-base leading-[1.7] text-muted">
          {profile.bio}
        </p>

        <pre className="mt-7 overflow-x-auto rounded-code border border-border bg-surface-alt p-4 font-mono text-xs leading-[1.8]">
          <code>
            <span className="code-comment"># ~/.config/hypr/education.conf</span>
            {'\n'}
            <span className="code-section">education</span> {'{'}
            {'\n'}
            {'  '}
            <span className="code-var">institution</span> ={' '}
            <span className="code-str">&quot;{education.institution}&quot;</span>
            {'\n'}
            {'  '}
            <span className="code-var">degree</span>      ={' '}
            <span className="code-str">&quot;{education.degree}&quot;</span>
            {'\n'}
            {'  '}
            <span className="code-var">years</span>       ={' '}
            <span className="code-str">&quot;{education.years}&quot;</span>
            {'\n'}
            {'  '}
            <span className="code-var">cgpa</span>        ={' '}
            <span className="code-num">&quot;{education.cgpa}&quot;</span>
            {'\n'}
            {'  '}
            <span className="code-var">focus</span>       ={' '}
            <span className="code-str">&quot;{education.focus}&quot;</span>
            {'\n'}
            {'}'}
          </code>
        </pre>
      </div>

      <div className="space-y-6">
        {skillCategories.map((group) => (
          <div key={group.category}>
            <h3 className="mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.06em] text-muted">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((name) => {
                const Icon = iconMap[name];
                return (
                  <li key={name} className="skill-chip">
                    {Icon && <Icon size={13} aria-hidden="true" />}
                    <span>{name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
