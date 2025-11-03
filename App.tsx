
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Separator from './components/Separator';

declare global {
  interface Window {
    lucide: any;
  }
}

const App: React.FC = () => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, []);
  
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    root.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased font-sans">
      <div className="grainy"></div>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="container mx-auto px-4 md:px-8 max-w-4xl">
        <HeroSection />
        <Separator />
        <ProjectsSection />
        <Separator />
        <ContactSection />
      </main>
      <footer className="text-center py-12 text-xs text-muted-foreground lowercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} Pratik.</p>
      </footer>
    </div>
  );
};

export default App;