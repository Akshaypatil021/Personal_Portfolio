import { ArrowRight } from 'lucide-react';

const StartConversation = () => {
  return (
    <section id="conversation" className="py-8 sm:py-9 border-b border-dotted border-hairline w-full">
      {/* Header: Instrument Serif matching photo */}
      <div className="pb-3 mb-10 border-b border-dotted border-hairline">
        <h2 className="font-display text-[30px] sm:text-[34px] font-normal text-white tracking-tight">
          Start a Conversation
        </h2>
      </div>

      {/* Center Call-to-Action Block */}
      <div className="flex flex-col items-center justify-center py-10 sm:py-14 text-center">
        {/* Akshay's Personal Motto in Instrument Serif (font-display) */}
        <h3 className="font-display text-[38px] sm:text-[54px] md:text-[62px] font-normal text-white tracking-[-0.5px] sm:tracking-[-1px] leading-[1.05] mb-7 select-none">
          Design • Architect • Deploy
        </h3>

        {/* Primary Pill Button */}
        <a
          href="mailto:patils.akshay21@gmail.com"
          className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 rounded-full bg-white text-[#0F0E0E] font-sans text-[13px] sm:text-[14px] font-semibold shadow-cta-glow hover:bg-neutral-1 hover:scale-105 transition-all duration-200"
        >
          <span>Let's build something scalable</span>
          <ArrowRight size={15} />
        </a>
      </div>
    </section>
  );
};

export default StartConversation;
