import React, { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

const Portofolio = () => {
  const [filter, setFilter] = useState("All");

  // logika filter project diperbaiki
  const filteredProjects = projects.filter(project => {
    return filter === 'All' ? true : project.category === filter;
  });

  return (
    <section className="porto-section">
      <h2>Portofolio</h2>

      {/* button filter */}
      <div className="filter-button">
        <button onClick={() => setFilter("All")}>Semua</button>
        <button onClick={() => setFilter("Web Dev")}>Web Dev</button>
        <button onClick={() => setFilter("IoT")}>IoT</button>
        <button onClick={() => setFilter("Data Science")}>Data Science</button>
      </div>

      {/* grid project */}
      <div className="project-grid">
        {filteredProjects.map((project)=> (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Portofolio;