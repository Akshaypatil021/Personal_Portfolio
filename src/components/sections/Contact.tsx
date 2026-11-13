import { Mail, Linkedin, Github, Code, Globe, FileText, ArrowUpRight } from 'lucide-react';

const contactButtons = [
  {
    name: 'Mail',
    url: 'mailto:patils.akshay21@gmail.com',
    icon: Mail,
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/akshay-patil-305a23242/',
    icon: Linkedin,
  },
  {
    name: 'GitHub',
    url: 'https://github.com/Akshaypatil021',
    icon: Github,
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/akshay_patil021/',
    icon: Code,
  },
  {
    name: 'Live Web',
    url: 'https://akshaypatil021.netlify.app/',
    icon: Globe,
  },
  {
    name: 'Resume',
    url: `${import.meta.env.BASE_URL}Akshay_Patil_Full-Stack.pdf`,
    icon: FileText,
  },
];

const Contact = () => {
  return (
    <section id="contact" className="border-b border-dotted border-hairline py-8 sm:py-9 w-full">
      {/* Section Title in Instrument Serif */}
      <h2 className="font-display text-[28px] sm:text-[32px] font-normal text-white mb-5">
        Contact
      </h2>

      {/* Grid of Compact Bordered Interaction Boxes like Om Kadane */}
      <div className="flex flex-wrap gap-2.5 sm:gap-3">
        {contactButtons.map((btn) => {
          const Icon = btn.icon;
          const isExternal = btn.url.startsWith('http') || btn.name === 'Resume';
          return (
            <a
              key={btn.name}
              href={btn.url}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2.5 px-3.5 py-2 border border-dotted border-hairline bg-white/[0.02] text-body hover:text-white hover:border-[#737373] transition-colors group select-none min-w-[105px] sm:min-w-[120px] justify-between"
            >
              <div className="flex items-center gap-2">
                <Icon size={14} className="text-muted group-hover:text-orangeHover transition-colors shrink-0" />
                <span className="font-sans text-[13px] text-white font-normal">
                  {btn.name}
                </span>
              </div>
              <ArrowUpRight size={12} className="text-muted group-hover:text-orangeHover group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default Contact;
