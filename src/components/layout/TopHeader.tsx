import { useState, useEffect } from 'react';

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
];

const TopHeader = () => {
  const [activeTab, setActiveTab] = useState<string>('Home');

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('hero');
      const projects = document.getElementById('projects');
      const about = document.getElementById('about');
      const scrollPos = window.scrollY + 100;

      if (about && scrollPos >= about.offsetTop) {
        setActiveTab('About');
      } else if (projects && scrollPos >= projects.offsetTop) {
        setActiveTab('Projects');
      } else {
        setActiveTab('Home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0F0E0E]/95 backdrop-blur-md border-b border-dotted border-hairline transition-all duration-300">
      {/* Exactly framed by left & right vertical dotted hairlines matching main content column */}
      <div className="w-full max-w-[798px] mx-auto border-l border-r border-dotted border-hairline px-4 sm:px-6 h-[52px] sm:h-[58px] flex items-center justify-between">
        
        {/* Left: Brand Monogram */}
        <a 
          href="#hero" 
          className="font-display text-[22px] sm:text-[24px] text-white hover:opacity-80 transition-opacity select-none tracking-normal"
        >
          Akshay
        </a>

        {/* Right: Nav Links with active dot indicator */}
        <nav className="flex items-center gap-6 sm:gap-7 text-[13px] sm:text-[14px] font-sans">
          {navItems.map((item) => {
            const isActive = activeTab === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`relative transition-colors flex flex-col items-center ${
                  isActive ? 'text-white font-medium' : 'text-muted hover:text-body'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-1 h-1 rounded-full bg-white mt-0.5 animate-pulse" />
                )}
              </a>
            );
          })}
        </nav>

      </div>
    </header>
  );
};

export default TopHeader;
