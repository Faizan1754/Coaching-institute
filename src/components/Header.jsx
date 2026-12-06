import { useState } from "react";
import { NAME, PHONE_SHOW, PHONE_WA } from "../data.js";

const LINKS = [
  ["Batches", "#batches"],
  ["Courses", "#courses"],
  ["Faculty", "#faculty"],
  ["Results", "#results"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#top">
          {NAME}
          <small>Laxmi Nagar, Delhi</small>
        </a>
        <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav className={"links" + (open ? " open" : "")} aria-label="Main">
          {LINKS.map(([text, href]) => (
            <a key={text} href={href} onClick={() => setOpen(false)}>{text}</a>
          ))}
          <a className="tel" href={`tel:+${PHONE_WA}`}>{PHONE_SHOW}</a>
        </nav>
      </div>
    </header>
  );
}
