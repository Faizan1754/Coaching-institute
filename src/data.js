// Edit everything in this file to match your institute.

export const NAME = "F Classes";
export const PHONE_SHOW = "91--------";
export const PHONE_WA = "91---------"; // country code + number, no + or spaces
export const ADDRESS = "2nd Floor, Block C, Laxmi Nagar, Delhi";

export const wa = (text) => `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(text)}`;

export const BATCHES = [
  { n: "Foundation Maths and Science", g: "6–8", cls: "Class 6–8", days: "Mon–Fri", time: "4:30–6:00 pm", start: "5 Jan", left: 11 },
  { n: "Board Batch: Maths and Science", g: "9–10", cls: "Class 10", days: "Mon–Sat", time: "4:00–6:00 pm", start: "5 Jan", left: 4 },
  { n: "Class 9 Maths, Science, English", g: "9–10", cls: "Class 9", days: "Mon–Sat", time: "3:30–5:30 pm", start: "1 Apr", left: 14 },
  { n: "PCM for Class 11", g: "11–12", cls: "Class 11", days: "Mon–Sat", time: "7:00–10:00 am", start: "1 Apr", left: 9 },
  { n: "PCB for Class 12", g: "11–12", cls: "Class 12", days: "Mon–Sat", time: "7:00–10:00 am", start: "5 Jan", left: 6 },
  { n: "JEE Main Droppers", g: "Droppers", cls: "JEE Droppers", days: "Mon–Sat", time: "9:00 am–2:00 pm", start: "1 Apr", left: 17 },
  { n: "NEET Droppers", g: "Droppers", cls: "NEET Droppers", days: "Mon–Sat", time: "9:00 am–2:00 pm", start: "1 Apr", left: 12 },
];

export const GROUPS = ["All", "6–8", "9–10", "11–12", "Droppers"];

export const CLASS_OPTIONS = ["Class 6–8", "Class 9", "Class 10", "Class 11", "Class 12", "JEE Droppers", "NEET Droppers"];

export const COURSES = [
  ["Class 6 to 8", "Maths, Science and English with a weekly worksheet. We fix the basics before they turn into gaps in Class 9.", "₹2,200 / month"],
  ["Class 9 and 10", "CBSE and Delhi board syllabus finished by December, then three months of full-length papers.", "₹3,000 / month"],
  ["Class 11 and 12", "Physics, Chemistry, Maths or Biology taught together with board and entrance exam practice.", "₹4,500 / month"],
  ["JEE and NEET droppers", "Six days a week, a test every Sunday, and a doubt class after every test.", "₹78,000 / year"],
];

export const FACULTY = [
  ["Rakesh ", "Maths, Class 9 to JEE", "M.Sc. Maths, 14 years teaching"],
  ["Dr. Verma", "Biology, Class 11 to NEET", "Ph.D. Zoology, 11 years teaching"],
  ["Imran", "Physics, Class 11 to JEE", "B.Tech IIT Roorkee, 9 years teaching"],
  ["Pooja", "Chemistry and Science", "M.Sc. Chemistry, 12 years teaching"],
];

// Sample figures. Replace with your real results.
export const RESULTS = [
  ["38 of 52", "Class 10 students scored 90% or above in the 2026 boards"],
  ["21", "students cleared JEE Main with 95 percentile or above"],
  ["17", "students secured a government medical college seat through NEET"],
];
