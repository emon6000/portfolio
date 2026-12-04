import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './ProjectCarousel.css';

const ProjectCarousel = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapper = useRef(null);

  useEffect(() => {
    if (!projects || projects.length < 2) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    function sync() {
      clearInterval(timer);
      if (motion.matches || document.hidden) return;
      timer = setInterval(() => {
        if (!wrapper.current?.matches(':hover, :focus-within')) {
          setActiveIndex(prev => (prev + 1) % projects.length);
        }
      }, 3000);
    }
    sync();
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      clearInterval(timer);
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [projects]);

  if (!projects || projects.length === 0) return null;

  const nextProject = () => setActiveIndex((prev) => (prev + 1) % projects.length);
  const prevProject = () => setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <div ref={wrapper} className="carousel-wrapper" role="region" aria-label="Featured projects">
      <button className="nav-button prev-button" aria-label="Previous project" onClick={prevProject}>&#8249;</button>
      
      <div className="carousel-3d-scene">
        {projects.map((project, index) => {
          let offset = index - activeIndex;
          if (offset < -1) offset += projects.length;
          if (offset > 1) offset -= projects.length;

          let cardClass = 'carousel-card';
          if (offset === 0) cardClass += ' active';
          else if (offset === 1) cardClass += ' right';
          else if (offset === -1) cardClass += ' left';
          else cardClass += ' hidden';

          return (
            <div key={project.id} className={cardClass} inert={offset !== 0}>
              <div className="card-top-tag">{project.tech.split(',')[0]}</div>
              <h3 className="card-title">{project.title}</h3>
              <p className="card-desc">{project.description}</p>
              
              <Link className="card-footer" to={`/project/${project.id}`} aria-label={`Explore ${project.title}`}>
                <span className="explore-text">EXPLORE</span>
                <div className="explore-icon">&#8594;</div>
              </Link>
            </div>
          );
        })}
      </div>

      <button className="nav-button next-button" aria-label="Next project" onClick={nextProject}>&#8250;</button>
    </div>
  );
};

export default ProjectCarousel;
