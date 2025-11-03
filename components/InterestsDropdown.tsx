import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const interests = [
  'generative art',
  'osint',
  'retro hardware',
  'typography',
  'competitive programming'
];

const InterestsDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };


  return (
    <div className="relative" ref={dropdownRef} onKeyDown={handleKeyDown}>
      <button
        onClick={toggleDropdown}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-6 border border-border bg-transparent hover:border-primary/50 hover:shadow-glow text-foreground transition-all duration-300"
      >
        Stuff I'm Into now
        <i data-lucide="chevron-down" className={`w-4 h-4 ml-2 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></i>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute z-10 mt-2 w-56 rounded-md bg-card border border-border shadow-lg right-0 text-left"
            role="menu"
          >
            {interests.map((interest) => (
              <li key={interest} className="text-muted-foreground block px-4 py-2 text-sm font-sans border-b border-border last:border-b-0" role="menuitem">
                {interest}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InterestsDropdown;