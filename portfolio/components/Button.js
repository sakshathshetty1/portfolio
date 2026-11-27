import Link from "next/link";

// A reusable button. Pass "href" to make it a link, or "onClick" for a normal button.
export default function Button({ text, href, onClick, type = "button", outline = false }) {
  const className = outline ? "btn btn-outline" : "btn";

  if (href) {
    return (
      <Link href={href} className={className}>
        {text}
      </Link>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick}>
      {text}
    </button>
  );
}
