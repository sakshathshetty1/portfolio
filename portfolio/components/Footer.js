import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-icons">
        <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
          <Github size={20} />
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
          <Linkedin size={20} />
        </a>
        <a href="mailto:yourname@example.com">
          <Mail size={20} />
        </a>
      </div>
      <p>© 2026 Your Name. Built with Next.js</p>
    </footer>
  );
}
