import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface SkillRow {
  category: string;
  skills: string[];
}

// Akshay's skills organized into categories
const skillsData: SkillRow[] = [
  {
    category: 'DEVELOPMENT',
    skills: [
      'Python',
      'Node.js',
      'Express.js',
      'Laravel (PHP)',
      'React.js',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3 / Tailwind',
      'Java',
      'C',
      'REST APIs'
    ]
  },
  {
    category: 'DEVOPS & CLOUD',
    skills: [
      'Docker',
      'AWS Fundamentals',
      'CI/CD Pipelines',
      'GitHub Actions',
      'Linux',
      'Jenkins',
      'Kubernetes',
      'Ansible',
      'Grafana',
      'Vercel',
      'Firebase'
    ]
  },
  {
    category: 'DATABASES & DATA',
    skills: [
      'MySQL',
      'MongoDB',
      'SQLite',
      'PostgreSQL',
      'Redis',
      'Database Design & Normalization',
      'CRUD Optimization'
    ]
  },
  {
    category: 'ARCHITECTURE & SYSTEMS',
    skills: [
      'RESTful API Engineering',
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
      'MVC Architecture',
      'System Design (Basics)',
      'Async Programming',
      'Microservices Data Flow'
    ]
  },
  {
    category: 'AI & WORKFLOWS',
    skills: [
      'Ollama (Llama3)',
      'NLP',
      'Sentence Transformers',
      'FAISS',
      'Scikit-Learn',
      'Prompt Engineering',
      'Claude Code',
      'Cursor',
      'Agentic Coding'
    ]
  }
];

const Skills = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <section id="skills" className="py-8 sm:py-9 border-b border-dotted border-hairline w-full">
      {/* Header row: Left 'Capabilities', Right '( HOVER TO PLAY )' */}
      <div className="flex items-baseline justify-between pb-3 mb-6 border-b border-dotted border-hairline">
        <h2 className="font-display text-[30px] sm:text-[34px] font-normal text-white tracking-tight">
          Capabilities
        </h2>
      </div>

      {/* Row-by-Row Cards with dashed/dotted border hover effect like Education */}
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
          }
        }}
        className="space-y-3"
      >
        {skillsData.map((row) => (
          <motion.div
            key={row.category}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.35 } }
            }}
            className="p-4 sm:p-5 rounded-none border border-dotted border-hairline hover:border-[#737373] bg-surface-subtle/40 hover:bg-surface-subtle/70 transition-all duration-300 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 items-start group"
          >
            {/* Left Category Label: Neutral text-muted, stays consistent without bolding on hover */}
            <div className="font-mono text-[11px] text-muted tracking-code-loose uppercase pt-1.5 select-none font-normal">
              {row.category}
            </div>

            {/* Right Skills Badges */}
            <div className="flex flex-wrap gap-2 items-center">
              {row.skills.map((skill) => (
                <div
                  key={skill}
                  className="px-3 py-1.5 rounded-[8px] bg-[#141414] border border-white/5 text-[#D4D4D4] font-sans text-[12px] sm:text-[13px] font-medium transition-all duration-200 hover:scale-105 hover:bg-[#1E1E1E] hover:border-white/20 hover:text-white hover:shadow-[0_0_12px_rgba(255,255,255,0.06)] cursor-default select-none flex items-center gap-1.5"
                >
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
