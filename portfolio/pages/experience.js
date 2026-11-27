const experiences = [
  {
    role: "Web Development Intern",
    place: "ABC Company",
    time: "June 2026 - July 2026",
    text: "Worked on the company website using HTML, CSS and JavaScript. Fixed some bugs and made pages responsive.",
  },
  {
    role: "Member - Coding Club",
    place: "Your College Name",
    time: "2025 - Present",
    text: "Take part in weekly coding sessions and help junior students with programming doubts.",
  },
  {
    role: "Volunteer",
    place: "College Tech Fest",
    time: "March 2026",
    text: "Helped in organizing events and managing registrations.",
  },
];

export default function Experience() {
  return (
    <section>
      <h1>Experience</h1>

      {experiences.map((e) => (
        <div className="card" key={e.role}>
          <h3>{e.role}</h3>
          <p className="small">{e.place} | {e.time}</p>
          <p>{e.text}</p>
        </div>
      ))}
    </section>
  );
}
