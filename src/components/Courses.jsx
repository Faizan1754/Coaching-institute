import { COURSES } from "../data.js";

export default function Courses() {
  return (
    <section id="courses">
      <div className="wrap">
        <h2>Courses and fees</h2>
        <p className="sub">Fees are for one subject group. Study material and test papers are included.</p>
        <div className="rows">
          {COURSES.map(([title, desc, fee]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="fee">{fee}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
