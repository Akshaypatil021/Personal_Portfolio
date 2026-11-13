import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  external?: boolean;
  target?: string;
  rel?: string;
  disabled?: boolean;
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  className = '',
  icon,
  iconPosition = 'left',
  external = false,
  target,
  rel,
  disabled = false,
}: ButtonProps) => {
  // Base font is Inter per design.md with crisp accessibility
  const baseClasses = 'inline-flex items-center justify-center font-sans transition-all duration-200 focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed';
  
  // Variants mapping directly to design.md tokens:
  // primary: pill-shaped {rounded.full}, bg #FFFFFF, text #0F0E0E, subtle shadow glow
  // secondary: small dotted button {rounded.xs} (6px), 1px dotted #272727, text #A1A1A1, bg rgba(255,255,255,0.02)
  // outline: 1px dotted hairline with transparent bg
  // ghost: clean text link with subtle hover
  const variantClasses = {
    primary: 'bg-white text-canvas font-semibold rounded-full shadow-cta-glow hover:bg-neutral-1 hover:opacity-95',
    secondary: 'bg-white/[0.02] text-body border border-dotted border-hairline rounded-xs hover:border-[#737373] hover:text-white hover:opacity-90',
    outline: 'bg-transparent text-body border border-dotted border-hairline rounded-xs hover:border-[#737373] hover:text-white',
    ghost: 'bg-transparent text-muted hover:text-white hover:bg-white/[0.03] rounded-xs',
  };
  
  // Sizes aligned with design.md (large CTA: 44px min height, 14px font; small: 30px height, 11px font)
  const sizeClasses = {
    sm: 'text-[11px] leading-[1.5] px-2.5 py-1.5 h-[30px]',
    md: 'text-[13px] leading-[1.5] px-4 py-2 h-[36px]',
    lg: 'text-[14px] leading-[1.25] px-[18px] py-[11px] h-[44px]',
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  
  const isTargetBlank = target === '_blank' || external;
  const isRel = rel || (isTargetBlank ? 'noopener noreferrer' : undefined);

  if (href) {
    return (
      <a 
        href={href}
        className={classes}
        target={isTargetBlank ? '_blank' : undefined}
        rel={isRel}
      >
        {icon && iconPosition === 'left' && <span className="mr-2 inline-flex items-center">{icon}</span>}
        {children}
        {icon && iconPosition === 'right' && <span className="ml-2 inline-flex items-center">{icon}</span>}
      </a>
    );
  }
  
  return (
    <button 
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
    >
      {icon && iconPosition === 'left' && <span className="mr-2 inline-flex items-center">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="ml-2 inline-flex items-center">{icon}</span>}
    </button>
  );
};

export default Button;
