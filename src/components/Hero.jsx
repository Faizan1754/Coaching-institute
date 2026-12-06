import { BATCHES, NAME, PHONE_SHOW, PHONE_WA, wa } from "../data.js";

export default function Hero({ onPick }) {
  const soon = BATCHES.filter((b) => b.left <= 11);

  return (
    <div className="wrap hero" id="top">
      <div>
        <h1>Maths, Science and English coaching for Class 6 to 12, and JEE and NEET droppers.</h1>
        <p>
          Batches of 25 students or fewer. A test every week, and a parent meeting every month to go
          through the marks.
        </p>
        <div className="cta">
          <a
            className="btn"
            href={wa(`Hello, I want to know about batches at ${NAME}.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask on WhatsApp
          </a>
          <span>
            or call <a href={`tel:+${PHONE_WA}`}>{PHONE_SHOW}</a>
          </span>
        </div>
      </div>

      <div className="board">
        <h2>Batches starting soon</h2>
        {soon.map((b) => (
          <a key={b.n} href="#contact" onClick={() => onPick(b.cls)}>
            <b>{b.n}</b>
            <span>From {b.start}, {b.time}</span>
            <div className="left">{b.left} seats left</div>
          </a>
        ))}
      </div>
    </div>
  );
}
