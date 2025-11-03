import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  },
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { title, description, tags, icon, liveUrl, githubUrl } = project;

  useEffect(() => {
    if(window.lucide) {
      window.lucide.createIcons();
    }
  }, [icon]);

  return (
    <motion.div
      className="bg-card border border-border rounded-md overflow-hidden group relative flex flex-col transition-all duration-300 hover:border-primary/30 hover:shadow-glow"
      variants={cardVariants}
    >
      <div className="h-48 flex items-center justify-center bg-secondary/30 border-b border-border">
         <i data-lucide={icon} className="w-16 h-16 text-muted-foreground group-hover:text-primary transition-colors duration-500"></i>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4 flex-grow font-sans">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span key={tag} className="text-xs font-mono px-2 py-1 bg-secondary text-muted-foreground rounded-sm">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center space-x-4 mt-auto pt-4 border-t border-border">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
              Live Demo <i data-lucide="arrow-up-right" className="w-4 h-4 ml-1"></i>
            </a>
          )}
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
            View Code <i data-lucide="github" className="w-4 h-4 ml-1"></i>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;