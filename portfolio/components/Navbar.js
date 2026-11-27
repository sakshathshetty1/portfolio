import Link from "next/link";
import { useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        My Portfolio
      </Link>

      <ul className={open ? "nav-links show" : "nav-links"}>
        <li><Link href="/" onClick={() => setOpen(false)}>Home</Link></li>
        <li><Link href="/about" onClick={() => setOpen(false)}>About</Link></li>
        <li><Link href="/projects" onClick={() => setOpen(false)}>Projects</Link></li>
        <li><Link href="/experience" onClick={() => setOpen(false)}>Experience</Link></li>
        <li><Link href="/skills" onClick={() => setOpen(false)}>Skills</Link></li>
        <li><Link href="/achievements" onClick={() => setOpen(false)}>Achievements</Link></li>
        <li><Link href="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
      </ul>

      <div className="nav-right">
        <button className="icon-btn" onClick={toggleTheme} aria-label="Switch theme">
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
}
