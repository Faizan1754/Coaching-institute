import { useState } from "react";
import { BATCHES, GROUPS } from "../data.js";

const label = (g) => (g === "All" ? "All classes" : g === "Droppers" ? "Droppers" : `Class ${g}`);

export default function Batches({ onPick }) {
  const [group, setGroup] = useState("All");
  const rows = BATCHES.filter((b) => group === "All" || b.g === group);

  return (
    <section id="batches">
      <div className="wrap">
        <h2>Batch timings</h2>
        <p className="sub">Find your class and pick a time slot. Seats are given in order of enquiry.</p>

        <div className="tabs" role="group" aria-label="Filter by class">
          {GROUPS.map((g) => (
            <button key={g} aria-pressed={group === g} onClick={() => setGroup(g)}>
              {label(g)}
            </button>
          ))}
        </div>

        <div className="tw">
          <table>
            <thead>
              <tr>
                {["Batch", "Days", "Time", "Starts", "Seats left", ""].map((t) => (
                  <th key={t}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((b) => (
                <tr key={b.n}>
                  <td>{b.n}</td>
                  <td>{b.days}</td>
                  <td>{b.time}</td>
                  <td>{b.start}</td>
                  <td className={b.left <= 6 ? "low" : ""}>{b.left}</td>
                  <td>
                    <a href="#contact" onClick={() => onPick(b.cls)}>Enquire</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
