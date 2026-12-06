import { NAME, wa } from "../data.js";

export default function WhatsAppButton() {
  return (
    <a
      className="fab"
      href={wa(`Hello, I want to know about batches at ${NAME}.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
      </svg>
      WhatsApp us
    </a>
  );
}
