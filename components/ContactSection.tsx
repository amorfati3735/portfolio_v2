import React from 'react';
import { motion } from 'framer-motion';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 md:py-32 text-center">
       <motion.div
         initial={{ opacity: 0, y: 30 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, amount: 0.3 }}
         transition={{ duration: 1, ease: 'easeOut' }}
       >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          Inquiries
        </h2>
        <p className="max-w-xl mx-auto text-lg text-muted-foreground mb-10 font-sans">
          Open to collaborations. Reach out via email or find me on other platforms.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="mailto:pratikambastha5@gmail.com" className="inline-flex items-center justify-center rounded-md text-sm font-medium h-12 px-8 border border-border bg-transparent hover:border-primary/50 hover:shadow-glow text-foreground transition-all duration-300 w-full sm:w-auto">
                Send Mail
            </a>
            <div className="flex items-center justify-center space-x-2">
              <a href="https://github.com/amorfati3735" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md h-12 w-12 border border-border bg-transparent hover:border-primary/50 hover:shadow-glow text-foreground transition-all duration-300">
                <i data-lucide="github" className="w-5 h-5"></i>
              </a>
            </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;