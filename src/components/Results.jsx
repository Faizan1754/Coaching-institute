import { RESULTS } from "../data.js";

export default function Results() {
  return (
    <section id="results">
      <div className="wrap">
        <h2>Last year’s results</h2>
        <p className="sub">Marksheets and rank cards are available to see at the centre.</p>
        <div className="res">
          {RESULTS.map(([figure, text]) => (
            <div key={figure}>
              <strong>{figure}</strong>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="note">Sample figures. Replace them with your institute’s real results before going live.</p>
      </div>
    </section>
  );
}
