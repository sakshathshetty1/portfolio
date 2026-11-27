import { useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import Button from "../components/Button";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};

    if (name.trim() === "") {
      newErrors.name = "Please enter your name";
    }
    if (email.trim() === "") {
      newErrors.email = "Please enter your email";
    } else if (!email.includes("@") || !email.includes(".")) {
      newErrors.email = "Please enter a valid email";
    }
    if (message.trim().length < 10) {
      newErrors.message = "Message should be at least 10 characters";
    }

    setErrors(newErrors);

    // if there are no errors, the form is OK
    if (Object.keys(newErrors).length === 0) {
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    } else {
      setSent(false);
    }
  }

  return (
    <section>
      <h1>Contact Me</h1>

      <form onSubmit={handleSubmit} className="form">
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Email</label>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Message</label>
        <textarea
          rows="5"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here"
        />
        {errors.message && <p className="error">{errors.message}</p>}

        <Button text="Send Message" type="submit" />

        {sent && <p className="success">Thank you! Your message was sent.</p>}
      </form>

      <h2>Find me on</h2>
      <div className="social">
        <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
          <Github size={18} /> GitHub
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
          <Linkedin size={18} /> LinkedIn
        </a>
        <a href="mailto:yourname@example.com">
          <Mail size={18} /> Email
        </a>
      </div>
    </section>
  );
}
