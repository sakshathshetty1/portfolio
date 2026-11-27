import Button from "../components/Button";

export default function Home() {
  return (
    <section className="hero">
      <p className="hello">Hello, I am</p>
      <h1>Your Name</h1>
      <h2>Computer Science Student</h2>
      <p className="summary">
        I am a second year B.Tech student who loves web development. I am
        learning React and Next.js and I enjoy building small projects.
      </p>
      <div className="hero-buttons">
        <Button text="View Projects" href="/projects" />
        <Button text="Contact Me" href="/contact" outline />
      </div>
    </section>
  );
}
