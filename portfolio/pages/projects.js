import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    title: "To-Do List App",
    description: "A simple app to add and delete daily tasks. Tasks are saved in the browser.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/yourusername/todo-app",
    demo: "https://example.com",
  },
  {
    title: "Weather App",
    description: "Shows the weather of any city by using a free weather API.",
    tech: ["React", "API", "CSS"],
    github: "https://github.com/yourusername/weather-app",
    demo: "https://example.com",
  },
  {
    title: "Quiz Game",
    description: "A multiple choice quiz that shows your score at the end.",
    tech: ["React", "JavaScript"],
    github: "https://github.com/yourusername/quiz-game",
    demo: "https://example.com",
  },
];

export default function Projects() {
  return (
    <section>
      <h1>My Projects</h1>
      <p>Here are some projects I made while learning.</p>

      <div className="grid">
        {projects.map((p) => (
          <ProjectCard
            key={p.title}
            title={p.title}
            description={p.description}
            tech={p.tech}
            github={p.github}
            demo={p.demo}
          />
        ))}
      </div>
    </section>
  );
}
