import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-card-image">
        <img src={project.image} alt={project.title} />
      </div>
      <div className="project-card-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tech-stack">
          {project.icons.map((icon, index) => (
            <span key={index} className="tech-icon">{icon}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;