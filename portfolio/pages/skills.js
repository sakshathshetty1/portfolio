const skills = {
  Languages: ["HTML", "CSS", "JavaScript", "Python", "C"],
  Frameworks: ["React", "Next.js"],
  Tools: ["Git", "GitHub", "VS Code", "Vercel"],
};

export default function Skills() {
  return (
    <section>
      <h1>My Skills</h1>

      {Object.keys(skills).map((category) => (
        <div key={category} className="skill-group">
          <h2>{category}</h2>
          <div className="tags">
            {skills[category].map((s) => (
              <span key={s} className="tag">{s}</span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
