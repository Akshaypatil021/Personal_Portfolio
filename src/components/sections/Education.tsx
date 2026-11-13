import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../ui/SectionTitle';

interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  grade?: string;
  details: string[];
}

const educationData: EducationItem[] = [
  {
    id: 'dyp',
    institution: 'D Y Patil College of Engineering & Management, Kolhapur',
    degree: 'Master of Computer Applications (MCA)',
    duration: '2025 — 2027',
    grade: 'Current CGPA: 9.0',
    details: [
      'Hands-on experience with Laravel, MySQL, and backend development through academic projects',
      'Regular practice of DSA and problem-solving',
      'Active participation in hackathons and technical events'
    ]
  },
  {
    id: 'scg',
    institution: 'Shivraj College Gadhinglaj, Kolhapur',
    degree: 'Bachelor of Computer Applications (BCA)',
    duration: '2022 — 2025',
    grade: 'CGPA: 8.52',
    details: [
      'Focused on Computer Science fundamentals, Data Structures, Algorithms, and Software Development',
      'Active participation in technical clubs and hackathons'
    ]
  },
  {
    id: 'jcg',
    institution: 'Jagruti College Gadhinglaj, Kolhapur',
    degree: 'Higher Secondary Certificate (12th Board)',
    duration: '2020 — 2022',
    grade: 'Score: 80.81%',
    details: [
      'Analytical & logical thinking',
      'Computer & data handling fundamentals',
      'Strong problem-solving foundation'
    ]
  }
];

const Education = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <section id="education" className="py-8 sm:py-9 border-b border-dotted border-hairline w-full">
      <SectionTitle subtitle="Academic background and qualifications">
        Education
      </SectionTitle>

      <motion.div
        ref={ref}
        className="space-y-4"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
          }
        }}
      >
        {educationData.map((item) => (
          <motion.div
            key={item.id}
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
            }}
            className="surface-card p-5 sm:p-6 group transition-colors hover:border-[#737373]"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-dotted border-hairline">
              <div>
                <h3 className="font-sans text-[17px] sm:text-[19px] font-bold text-white group-hover:text-orangeHover transition-colors">
                  {item.degree}
                </h3>
                <div className="font-sans text-[13px] text-body mt-0.5">
                  {item.institution}
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                {item.grade && (
                  <span className="font-mono text-[10px] tracking-code-loose uppercase text-white bg-white/[0.04] px-2 py-0.5 border border-dotted border-hairline">
                    {item.grade}
                  </span>
                )}
                <span className="font-mono text-[10px] tracking-code-loose uppercase text-muted bg-white/[0.02] px-2 py-0.5 border border-dotted border-hairline">
                  {item.duration}
                </span>
              </div>
            </div>

            <ul className="space-y-1.5 mt-3 text-[13px] text-body font-sans leading-[1.6]">
              {item.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-muted font-mono text-[11px] select-none mt-0.5">▹</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Education;
