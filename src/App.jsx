import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Batches from "./components/Batches.jsx";
import Courses from "./components/Courses.jsx";
import Faculty from "./components/Faculty.jsx";
import Results from "./components/Results.jsx";
import Contact from "./components/Contact.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import { NAME, ADDRESS } from "./data.js";

export default function App() {
  // Class chosen from the hero board or batch table; pre-fills the contact form.
  const [picked, setPicked] = useState("");

  return (
    <>
      <Header />
      <main>
        <Hero onPick={setPicked} />
        <Batches onPick={setPicked} />
        <Courses />
        <Faculty />
        <Results />
        <Contact picked={picked} />
      </main>
      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} {NAME}</span>
          <span>{ADDRESS}</span>
        </div>
      </footer>
      <WhatsAppButton />
    </>
  );
}
