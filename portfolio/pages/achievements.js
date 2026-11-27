import { Award, Trophy, Code } from "lucide-react";

export default function Achievements() {
  return (
    <section>
      <h1>Achievements</h1>

      <h2><Award size={22} /> Certifications</h2>
      <ul>
        <li>Responsive Web Design - freeCodeCamp</li>
        <li>JavaScript Basics - Coursera</li>
        <li>React Course - Udemy</li>
      </ul>

      <h2><Trophy size={22} /> Awards</h2>
      <ul>
        <li>Second prize in college coding contest (2025)</li>
        <li>Best First Year Project Award</li>
      </ul>

      <h2><Code size={22} /> Hackathons</h2>
      <ul>
        <li>Participated in Smart India Hackathon 2025</li>
        <li>Participated in College Hackathon - Team of 4</li>
      </ul>
    </section>
  );
}
