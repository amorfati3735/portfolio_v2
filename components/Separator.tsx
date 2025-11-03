import React from 'react';
import { motion } from 'framer-motion';

const Separator: React.FC = () => (
  <motion.div 
    className="text-center text-2xl text-primary tracking-widest my-16 md:my-24 font-serif select-none"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 1.5, ease: 'easeOut' }}
  >
    —— ✦ ——
  </motion.div>
);

export default Separator;
