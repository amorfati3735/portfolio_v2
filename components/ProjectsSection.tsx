import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import ProjectCard from './ProjectCard';

const projects: Project[] = [
  {
    title: 'Manga Image Translator',
    description: 'A tool that uses OCR and machine translation to translate text directly on manga images, preserving the original layout.',
    tags: ['Python', 'OpenCV', 'Tesseract', 'DeepL API'],
    icon: 'scan-text',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets, helping users to derive insights through charts and graphs.',
    tags: ['D3.js', 'React', 'Python', 'Flask'],
    icon: 'bar-chart-big',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Portfolio Website V1',
    description: 'My first personal portfolio website. A fun project to learn the fundamentals of web development and design.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    icon: 'code-xml',
    githubUrl: '#',
  },
];

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-24 md:py-32">
       <motion.div
         initial={{ opacity: 0, y: 30 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, amount: 0.3 }}
         transition={{ duration: 1, ease: 'easeOut' }}
       >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-center mb-16">
          Selected Works
        </h2>
       </motion.div>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </motion.div>
    </section>
  );
};

export default ProjectsSection;