import { useEffect, useState } from "react";
import { ADDRESS, CLASS_OPTIONS, PHONE_SHOW, PHONE_WA, wa } from "../data.js";

function Field({ label, error, children }) {
  return (
    <label className="f">
      <span>{label}</span>
      {children}
      {error && <em role="alert">{error}</em>}
    </label>
  );
}

const EMPTY = { name: "", phone: "", cls: "", msg: "" };

export default function Contact({ picked }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  useEffect(() => {
    if (picked) setForm((f) => ({ ...f, cls: picked }));
  }, [picked]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Enter the student’s name.";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ""))) next.phone = "Enter a 10-digit mobile number.";
    if (!form.cls) next.cls = "Choose a class or course.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const text =
      `Hello, I am enquiring for ${form.name.trim()} (${form.cls}). Call me on ${form.phone}.` +
      (form.msg.trim() ? ` ${form.msg.trim()}` : "");

    // To store enquiries on a server instead, POST `form` to your API here.
    setSent({ name: form.name.trim(), link: wa(text) });
  };

  return (
    <section id="contact">
      <div className="wrap">
        <h2>Enquire about a batch</h2>
        <p className="sub">Fill this in and we will call you back on the next working day, or message us directly.</p>

        <div className="contact">
          {sent ? (
            <div className="ok" role="status">
              <p><b>Enquiry for {sent.name} is ready.</b></p>
              <p>Send it to us on WhatsApp so it reaches the front desk.</p>
              <a className="btn" href={sent.link} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="two">
                <Field label="Student’s name" error={errors.name}>
                  <input value={form.name} onChange={set("name")} autoComplete="name" />
                </Field>
                <Field label="Parent’s mobile number" error={errors.phone}>
                  <input value={form.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" />
                </Field>
              </div>
              <Field label="Class or course" error={errors.cls}>
                <select value={form.cls} onChange={set("cls")}>
                  <option value="">Choose one</option>
                  {CLASS_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <Field label="Anything we should know (optional)">
                <textarea rows={3} value={form.msg} onChange={set("msg")} />
              </Field>
              <div>
                <button className="btn" type="submit">Send enquiry</button>
              </div>
            </form>
          )}

          <dl className="info">
            <dt>Address</dt>
            <dd>{ADDRESS}</dd>
            <dt>Phone and WhatsApp</dt>
            <dd><a href={`tel:+${PHONE_WA}`}>{PHONE_SHOW}</a></dd>
            <dt>Front desk hours</dt>
            <dd>Monday to Saturday, 9:00 am to 7:00 pm</dd>
            <dt>Free demo class</dt>
            <dd>Every Saturday at 11:00 am. Ask at the desk.</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
