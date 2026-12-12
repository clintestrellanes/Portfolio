import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { SplitText } from './SplitText';

interface HeroSectionProps {
  onScrollToNext: () => void;
}

const TRANSITION_EASE = [0.16, 1, 0.3, 1] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToNext }) => {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center bg-[#FAFAFA] text-[#111111] px-4 sm:px-8 md:px-12 lg:px-16 py-12 sm:py-16 overflow-hidden select-none"
    >
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center min-h-[360px] sm:min-h-[440px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: TRANSITION_EASE }}
          className="w-full flex flex-col items-center justify-center"
        >
          <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[104px] font-extrabold tracking-tighter leading-[1.04] font-display text-center text-balance max-w-5xl py-1">
            <SplitText
              text="Clint Jay C. Estrellanes"
              tag="span"
              className="text-[#171717]"
              delay={30}
              duration={0.55}
              threshold={0}
              rootMargin="0px"
              onLetterAnimationComplete={undefined}
            />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: TRANSITION_EASE }}
            className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm md:text-base font-medium text-neutral-500"
          >
            <span>Full Stack Web Developer</span>
            <span className="text-neutral-300 select-none" aria-hidden="true">•</span>
            <span className="font-mono text-neutral-600">2026</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Minimal Scroll Cue */}
      <motion.button
        type="button"
        onClick={onScrollToNext}
        aria-label="Scroll to About section"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.68, ease: TRANSITION_EASE }}
        className="group absolute bottom-7 sm:bottom-10 left-1/2 -translate-x-1/2 inline-flex flex-col items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer"
      >
        <span>Explore</span>
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-neutral-300/90 group-hover:border-neutral-900 group-hover:translate-y-0.5 transition-all">
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </motion.button>
    </section>
  );
};

export default HeroSection;
