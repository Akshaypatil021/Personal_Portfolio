import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

const roles = [
  'Full Stack Dev',
  'Backend Developer',
  'Cloud Dev',
  'AWS Dev',
  'SaaS Architect',
  'AI Agent Dev'
];

const Hero = () => {
  // Typing animation state for the rotating role subtitle
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing characters
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
        if (displayedText.length + 1 === fullText.length) {
          // Pause at complete word before starting deletion
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        // Deleting characters
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section id="hero" className="border-b border-dotted border-hairline pt-4 pb-8 sm:pb-9 w-full">
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-10 items-start">
        
        {/* LEFT PROFILE CARD (Exact match to Om Kadane's layout with Akshay's resume info) */}
        <motion.div 
          className="flex flex-col items-start"
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Avatar Container with 20px border radius per design.md */}
          <div className="w-[140px] h-[140px] sm:w-[160px] sm:h-[160px] rounded-[20px] bg-gradient-to-b from-[#222222] to-[#121212] border border-dotted border-hairline p-1 shadow-inner relative flex items-center justify-center overflow-hidden group">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 bg-white/5 opacity-50 group-hover:opacity-80 transition-opacity z-10 pointer-events-none" />
            
            {/* User Profile Image */}
            <img 
              src={`${import.meta.env.BASE_URL}ImageJun18202610_09_53P.jpeg`} 
              alt="Akshay Patil" 
              className="w-full h-full object-cover object-center rounded-[16px] grayscale contrast-110 group-hover:grayscale-0 transition-all duration-300"
            />
          </div>

          {/* Name & Title below Avatar from Resume */}
          <div className="mt-4 space-y-1">
            <h2 className="font-display text-[23px] font-normal text-white flex items-center gap-1.5 leading-snug">
              Akshay Patil
            </h2>
            <p className="font-sans text-[12px] text-[#A1A1A1] leading-tight font-normal">
              Full Stack Developer
            </p>
            
            {/* Dynamic Typing Rotating Text */}
            <div className="h-[18px] flex items-center font-mono text-[11px] text-[#737373] tracking-code-tight">
              <span>{displayedText}</span>
              <span className="w-1.5 h-3 bg-orangeHover ml-0.5 animate-pulse inline-block" />
            </div>
          </div>

          {/* Location in Geist Mono */}
          <div className="flex items-center gap-1 mt-3 font-mono text-[10px] tracking-code-loose uppercase text-[#737373]">
            <MapPin size={11} className="text-[#737373] shrink-0" />
            <span>Kolhapur, Maharashtra</span>
          </div>
        </motion.div>

        {/* RIGHT EDITORIAL HERO CONTENT (Akshay's original resume headline in 52px Instrument Serif) */}
        <motion.div 
          className="flex flex-col items-start"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Micro Category in Geist Mono */}
          <span className="font-mono text-[10px] tracking-code-loose uppercase text-[#737373] mb-3 select-none">
            Design • Architect • Deploy
          </span>

          {/* Hero Headline in Instrument Serif (52px desktop, tight 0.98 line-height matching photo) */}
          <h1 className="font-display text-[34px] sm:text-[48px] md:text-[52px] font-normal text-white leading-[0.98] tracking-[-1px] mb-4">
            Full Stack Developer building scalable Web, API-driven &amp; Cloud applications
          </h1>

          {/* Subtitle in Inter directly from your resume */}
          <p className="font-sans text-[14px] sm:text-[15px] text-[#A1A1A1] leading-[1.6] max-w-xl mb-7 font-normal">
            Specialized in Node.js, Express, Laravel &amp; Python backends, relational and NoSQL databases, secure RBAC architectures, and cloud DevOps deployment.
          </p>

          {/* Primary Pill Button 'About me →' */}
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0F0E0E] font-sans text-[13px] font-semibold shadow-cta-glow hover:bg-[#EEEEEE] transition-all duration-200"
          >
            <span>About me</span>
            <ArrowRight size={14} />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
