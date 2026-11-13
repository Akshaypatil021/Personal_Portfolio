import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import TechBadge from '../ui/TechBadge';

interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  location?: string;
  period: string;
  description: string[];
  tech: string[];
}

const experienceData: ExperienceItem[] = [
  {
    id: 1,
    title: 'Software Engineer I',
    company: 'Official Tech Project (DYPSEM)',
    location: 'Kolhapur, India',
    period: 'OCT 2025 — PRESENT',
    description: [
      'Built backend modules using Laravel MVC architecture—implemented controllers, models, routing, and validation logic.',
      'Designed and normalized MySQL schemas; handled relational queries and optimized CRUD operations for performance.',
      'Developed secure authentication and session handling to support role-based access and workflow control.',
      'Collaborated with frontend members on requirement mapping, API data flow, and system design decisions.',
      'Integrated database operations with Laravel Eloquent ORM for clean query management and maintainability.'
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'Eloquent ORM', 'REST APIs', 'Git']
  }
];

const Experience = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <section id="experience" className="py-8 sm:py-9 border-b border-dotted border-hairline w-full">
      {/* Header row: Instrument Serif title on left, Geist Mono entries on right */}
      <div className="flex items-baseline justify-between pb-3 mb-8 border-b border-dotted border-hairline">
        <h2 className="font-display text-[30px] sm:text-[32px] font-normal text-white tracking-tight">
          Experience
        </h2>
        <span className="font-mono text-[11px] text-muted uppercase tracking-code-loose select-none">
          01 ENTRIES
        </span>
      </div>

      {/* Experience Items List */}
      <motion.div
        ref={ref}
        className="space-y-8"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 }
          }
        }}
      >
        {experienceData.map((item) => (
          <motion.div
            key={item.id}
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
            }}
            className="group relative flex flex-col sm:flex-row items-start gap-4 sm:gap-8 cursor-pointer transition-all duration-300 p-3 sm:p-4 -mx-3 sm:-mx-4 rounded-lg overflow-hidden"
          >
            {/* Left-to-Right Ambient Light Beam STARTING FROM THE VERY FAR LEFT (where Date / Circle is located) */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/[0.045] via-white/[0.015] to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />

            {/* Left column (~180px - 200px): Date indicator with animated bullet marker */}
            <div className="w-full sm:w-[180px] md:w-[200px] shrink-0 pt-0.5 relative z-10">
              <div className="font-mono text-[11px] text-muted uppercase tracking-code-loose flex items-center gap-2.5 transition-colors duration-300">
                
                {/* Dual State Indicator Icon:
                    Normal: Hollow circle '○'
                    Hover: Glowing white diamond rotated box with inner bright dot */}
                <div className="relative w-4 h-4 flex items-center justify-center shrink-0">
                  {/* Default State: Hollow Circle */}
                  <span className="text-[12px] leading-none text-muted group-hover:opacity-0 transition-opacity duration-300 select-none">
                    ○
                  </span>
                  
                  {/* Hover State: Glowing Solid White Diamond with Soft Shadow */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                    <div className="w-3.5 h-3.5 rotate-45 bg-[#262626] border border-white/60 shadow-[0_0_10px_rgba(255,255,255,0.4)] flex items-center justify-center rounded-[1px]">
                      <div className="w-1.5 h-1.5 bg-white rounded-[0.5px]" />
                    </div>
                  </div>
                </div>

                <span>{item.period}</span>
              </div>
            </div>

            {/* Right column (flex-1): With Vertical border on hover */}
            <div className="flex-1 min-w-0 sm:pl-6 border-l border-transparent group-hover:border-white/70 relative z-10 transition-all duration-300">
              
              {/* Company / Organization Name (फक्त हे नाव होव्हर केल्यावर ठळक/बोल्ड आणि पांढरे होते) */}
              <div className="font-sans text-[13px] text-muted group-hover:text-white group-hover:font-semibold mb-1 transition-all duration-300">
                {item.company}
              </div>

              {/* Job Title (जसा आहे तसाच राहतो) */}
              <h3 className="font-sans text-[19px] sm:text-[21px] font-bold text-white mb-4">
                {item.title}
              </h3>

              {/* Bullet points preceded by em-dash — (मजकूर जसा आहे तसाच राहील) */}
              <ul className="space-y-2.5">
                {item.description.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-[13px] sm:text-[14px] text-body leading-[1.7] font-sans"
                  >
                    <span className="text-muted shrink-0 select-none leading-[1.7]">—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Tech stack badges in Geist Mono */}
              {item.tech && item.tech.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {item.tech.map((t) => (
                    <TechBadge key={t} tech={t} />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Experience;
