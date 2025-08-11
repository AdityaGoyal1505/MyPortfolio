import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';

const projects = [
  {
    title: 'GoJob',
    thumbnail: '/images/GoJob.png',
    description: 'A job board application built with a modern tech stack. It features job search, user authentication, and a dashboard for managing applications.',
    techStack: ['React', 'SpringBoot', 'SQL'],
    github: 'https://github.com/AdityaGoyal1505/Recruitment',
    liveDemo: 'https://jobportal-omega-lac.vercel.app/',
  },
  {
    title: 'Project Two',
    thumbnail: 'https://via.placeholder.com/300x200',
    description: 'An e-commerce platform with a full shopping cart and payment integration. Users can browse products, add items to their cart, and checkout securely.',
    techStack: ['Next.js', 'Firebase'],
    github: 'https://github.com/yourusername/project-two',
    liveDemo: 'https://project-two-demo.com',
  },
  {
    title: 'Project Three',
    thumbnail: 'https://via.placeholder.com/300x200',
    description: 'A social media clone where users can post, like, and comment on content. It includes real-time updates and user profiles.',
    techStack: ['Vue.js', 'Express', 'MySQL'],
    github: 'https://github.com/yourusername/project-three',
    liveDemo: 'https://project-three-demo.com',
  },
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

const Projects = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const currentProject = projects[index];

  return (
    <>
    <h1 id='project-tit'>Projects</h1>
    <div className="carousel-container">
      <button className="arrow left" onClick={prevSlide}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <div className="carousel-slide">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5 }}
            className="project-card"
          >
            <div className="card-content">
                <div className="thumbnail-container">
                    <img
                        src={currentProject.thumbnail}
                        alt={currentProject.title}
                        className="thumbnail"
                    />
                </div>
                <div className="project-details">
                    <h2 className="project-title">{currentProject.title}</h2>
                    <p className="desc">{currentProject.description}</p>
                    <div className="tech-stack">
                        {currentProject.techStack.map((tech, i) => (
                            <span key={i} className="tech-item">
                                {tech}
                            </span>
                        ))}
                    </div>
                    <div className="links">
                        <a href={currentProject.github} target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                        <a href={currentProject.liveDemo} target="_blank" rel="noopener noreferrer">
                            Live Demo
                        </a>
                    </div>
                </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button className="arrow right" onClick={nextSlide}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
    </>
  );
};

export default Projects;