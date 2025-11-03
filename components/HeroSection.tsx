import React from 'react';
import { motion } from 'framer-motion';
import InterestsDropdown from './InterestsDropdown';

const HeroSection: React.FC = () => {
  return (
    <section id="about" className="py-28 md:py-40 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
          Pratik.
        </h1>
        <p className="max-w-xl text-lg md:text-xl text-muted-foreground mb-4 leading-relaxed font-sans">
          CS undergrad at VIT Vellore. I like tinkering with things.
        </p>
        <p className="text-md text-muted-foreground/80 italic mb-10 font-serif">
          La meglio gioventù
        </p>
        <div className="flex items-center justify-center space-x-4">
          <InterestsDropdown />
          <a href="https://github.com/amorfati3735" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 w-10 border border-border bg-transparent hover:border-primary/50 hover:shadow-glow text-foreground transition-all duration-300">
            <i data-lucide="github" className="w-4 h-4"></i>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;