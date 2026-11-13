import { ReactNode } from 'react';

interface SectionTitleProps {
  children: ReactNode;
  subtitle?: string;
  badge?: string; // Optional uppercase code badge, e.g. "// 01. PROJECTS"
  align?: 'left' | 'center' | 'right';
}

const SectionTitle = ({ 
  children, 
  subtitle, 
  badge,
  align = 'left' 
}: SectionTitleProps) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center justify-center',
    right: 'text-right items-end justify-end',
  };

  return (
    <div className={`mb-8 sm:mb-10 flex flex-col ${alignmentClasses[align]}`}>
      {/* Optional Geist Mono technical accent badge */}
      {badge && (
        <span className="font-mono text-[10px] tracking-code-loose uppercase text-muted mb-2 select-none">
          {badge}
        </span>
      )}
      
      {/* Heading in Instrument Serif per design.md (heading-xxl: 34px, 400 weight, leading 1.25) */}
      <h2 className="font-display text-[30px] sm:text-[34px] font-normal text-white leading-[1.2] tracking-normal">
        {children}
      </h2>

      {subtitle && (
        <p className="font-sans text-[14px] sm:text-[15px] font-normal text-body mt-2.5 max-w-2xl leading-[1.6]">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
