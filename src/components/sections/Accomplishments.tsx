import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Users, Award, Zap, GitBranch, Star } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

interface Accomplishment {
  id: string;
  title: string;
  description: string;
  badge: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const accomplishmentsData: Accomplishment[] = [
  {
    id: 'leetcode',
    title: '200+ Algorithmic Problems Solved',
    description: 'Solved over 150 challenges on LeetCode with continuous practice on GeeksforGeeks & Codeforces. Focused on dynamic programming, graphs, and system complexity.',
    badge: 'LEETCODE // DSA',
    icon: Code,
  },
  {
    id: 'hackathon',
    title: 'GIT Belagavi Hackathon 2025',
    description: 'Built FairHire AI candidate screening model under 36-hour time constraints, removing human bias and parsing dynamic skill extractions.',
    badge: 'HACKATHON // AI',
    icon: Zap,
  },
  {
    id: 'dsa',
    title: 'Competitive Contest Participant',
    description: 'Regularly participate in timed programming contests using Java and Python to benchmark algorithmic agility, problem comprehension, and speed.',
    badge: 'CONTESTS // RATINGS',
    icon: Award,
  },
  {
    id: 'team-leader',
    title: 'Lead Architect in College Projects',
    description: 'Led technical modules and coordinated deployment workflows across academic software development teams with strict version control.',
    badge: 'LEADERSHIP // ACADEMICS',
    icon: Users,
  },
  {
    id: 'open-source',
    title: 'Open Source Contributions',
    description: 'Active contributor to developer tools, documentation refinements, and repository quality across GitHub repositories.',
    badge: 'GITHUB // OPEN-SOURCE',
    icon: GitBranch,
  },
  {
    id: 'github-stats',
    title: 'Consistent GitHub Activity',
    description: 'Maintain multiple production-grade public repositories with reproducible setup instructions, Docker containers, and clean Git commits.',
    badge: 'COMMITS // PUBLIC WORK',
    icon: Star,
  },
];

const Accomplishments = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <section id="accomplishments" className="py-8 sm:py-9 border-b border-dotted border-hairline w-full">
      <SectionTitle subtitle="Milestones, hackathons, and algorithmic achievements">
        Accomplishments &amp; Stats
      </SectionTitle>

      <motion.div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
          }
        }}
      >
        {accomplishmentsData.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.35 } }
              }}
              className="surface-card p-5 group transition-colors hover:border-[#737373] flex flex-col justify-between"
            >
              <div>
                {/* Header row with badge & icon */}
                <div className="flex items-center justify-between pb-3 border-b border-dotted border-hairline mb-3">
                  <span className="font-mono text-[9px] tracking-code-loose uppercase text-muted">
                    {item.badge}
                  </span>
                  <Icon size={14} className="text-muted group-hover:text-orangeHover transition-colors" />
                </div>

                <h3 className="font-sans text-[15px] font-bold text-white group-hover:text-orangeHover transition-colors mb-2 leading-snug">
                  {item.title}
                </h3>

                <p className="font-sans text-[13px] text-body leading-[1.6]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Accomplishments;
