const Footer = () => {
  return (
    <footer className="w-full bg-canvas border-t border-dotted border-hairline py-12 text-center select-none font-sans">
      <div className="w-full max-w-[798px] mx-auto border-l border-r border-dotted border-hairline px-4 sm:px-6 flex flex-col items-center justify-center space-y-2">
        {/* Designed & Developed by Akshay Patil ✌️ */}
        <p className="text-[13px] sm:text-[14px] text-muted flex items-center justify-center gap-1">
          <span>Designed &amp; Developed by</span>
          <span className="text-white font-medium">Akshay Patil</span>
        </p>

        {/* © 2026 All rights reserved. */}
        <p className="font-mono text-[11px] sm:text-[12px] text-muted/70 tracking-code-loose">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
