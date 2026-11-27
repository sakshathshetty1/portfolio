import { Github, ExternalLink } from "lucide-react";

// Props: title, description, tech (array), github, demo
export default function ProjectCard({ title, description, tech, github, demo }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="tags">
        {tech.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>

      <div className="card-links">
        <a href={github} target="_blank" rel="noreferrer">
          <Github size={16} /> GitHub
        </a>
        <a href={demo} target="_blank" rel="noreferrer">
          <ExternalLink size={16} /> Live Demo
        </a>
      </div>
    </div>
  );
}
