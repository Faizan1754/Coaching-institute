import { FACULTY } from "../data.js";

export default function Faculty() {
  return (
    <section id="faculty">
      <div className="wrap">
        <h2>Who teaches</h2>
        <p className="sub">Every class is taken by the teacher listed here. We do not hand batches to assistants.</p>
        <div className="fac">
          {FACULTY.map(([name, subject, qualification]) => (
            <div key={name}>
              <b>{name}</b>
              <div>{subject}</div>
              <span>{qualification}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
