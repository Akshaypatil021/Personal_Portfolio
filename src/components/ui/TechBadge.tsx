interface TechBadgeProps {
  tech: string;
  className?: string;
}

const TechBadge = ({ tech, className = '' }: TechBadgeProps) => {
  // Uses Geist Mono uppercase with dotted border and muted text per design.md tokens
  return (
    <span 
      className={`inline-flex items-center px-2 py-0.5 font-mono text-[10px] tracking-code-loose uppercase text-body bg-white/[0.02] border border-dotted border-hairline rounded-none select-none transition-colors hover:text-white hover:border-[#737373] ${className}`}
    >
      {tech}
    </span>
  );
};

export default TechBadge;
