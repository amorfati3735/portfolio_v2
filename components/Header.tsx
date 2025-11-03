
import React, { useState, useEffect } from 'react';

interface HeaderProps {
  theme: string;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { href: '#about', label: 'about' },
    { href: '#projects', label: 'works' },
    { href: '#contact', label: 'contact' },
  ];

  const handleScroll = () => {
    if (window.scrollY > 10) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ease-gothic ${isScrolled ? 'bg-background/80 backdrop-blur-sm border-b border-border' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-4 md:px-8 max-w-4xl h-24 flex items-center justify-between">
        <a href="#" className="text-foreground hover:text-primary transition-colors">
          <i data-lucide="home" className="w-6 h-6"></i>
        </a>
        <div className="flex items-center space-x-8">
          <ul className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors duration-300 lowercase tracking-widest text-sm font-serif">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
           <button onClick={toggleTheme} className="text-muted-foreground hover:text-foreground transition-colors duration-300 lowercase tracking-widest text-sm font-serif w-16 text-left">
            {theme === 'dark' ? 'dawn' : 'night'}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;