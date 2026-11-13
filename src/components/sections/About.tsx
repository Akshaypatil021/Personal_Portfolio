import { ArrowUpRight } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="border-b border-dotted border-hairline py-8 sm:py-9 w-full">
      {/* Header: Title Left, 'More about me ↗' Right */}
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="font-display text-[30px] sm:text-[34px] font-normal text-white tracking-tight">
          About
        </h2>
        <a 
          href={`${import.meta.env.BASE_URL}Akshay_Patil_Full-Stack.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-sans text-[13px] text-muted hover:text-white transition-colors"
        >
          <span>More about me</span>
          <ArrowUpRight size={13} />
        </a>
      </div>

      {/* Styled Prose in Instrument Serif Body-XL (26-28px, 1.32 line height) with Akshay's OWN resume content */}
      <div className="font-display text-[23px] sm:text-[27px] font-normal text-[#E2E8F0] leading-[1.32] tracking-normal space-y-4">
        <p>
          A full-stack <span className="font-sans font-bold text-white tracking-wide">Developer</span> building scalable, high-concurrency web applications using JavaScript, Node.js, Express.js, Laravel, PHP, and Python across backend and API-driven architectures.
        </p>
        <p className="font-sans text-[14px] sm:text-[15px] text-[#A1A1A1] leading-[1.65] font-normal">
          Skilled in REST API engineering, MVC frameworks, relational and NoSQL database design with MySQL &amp; MongoDB, secure JWT/RBAC authorization, and cloud DevOps deployments on AWS and Docker. Brings additional experience in practical AI/ML pipelines with Ollama &amp; NLP, backed by 200+ solved DSA challenges on LeetCode.
        </p>
      </div>
    </section>
  );
};

export default About;
