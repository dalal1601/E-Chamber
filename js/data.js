/* =====================================================
   EDIT THIS FILE TO ADD CONTENT. No other file needed.
   ===================================================== */

// Put the real submissions address here.
const EMAIL = "echamber.submissions@example.com";

// Newest entries can go anywhere: the site sorts by date.
// section: "Academic articles" | "Reading reports" | "Student projects" | "Topics"
// id must be unique, with no spaces.
const SECTIONS = ["Academic articles", "Reading reports", "Student projects", "Topics"];

const ENTRIES = [
  {
    id: "panopticon-to-platform",
    section: "Academic articles",
    title: "From the Panopticon to the platform",
    author: "Sample author",
    date: "2026-11-28",
    summary: "Does Bentham's prison still explain how we are watched online?",
    body: [
      "Jeremy Bentham imagined a circular prison in which a central tower could see into every cell, while prisoners could not tell whether anyone was looking. Michel Foucault later read it as a model of discipline: people who may be watched begin to watch themselves.",
      "Social platforms invite the comparison, but the fit is imperfect. We are not only seen from a centre. We also watch one another, perform for audiences and volunteer information in exchange for connection.",
      "A useful essay asks where the model holds and where it breaks. Who occupies the tower: a company, a state, an algorithm, or our own followers?"
    ]
  },
  {
    id: "discipline-and-punish",
    section: "Reading reports",
    title: "Reading report: Discipline and Punish",
    author: "Sample author",
    date: "2026-11-15",
    summary: "Michel Foucault (1975) on discipline, visibility and power.",
    body: [
      "Main idea: modern power works less through public spectacle and more through routines, examinations and observation that shape behaviour.",
      "Key concept: panopticism, where the possibility of being seen is enough to produce self-control.",
      "For media students: the book gives a vocabulary for thinking about visibility, but it was written before the internet, so apply it with care.",
      "A question for class: is visibility online always a form of control, or can it also be a form of power for the person seen?"
    ]
  },
  {
    id: "medium-is-the-message",
    section: "Reading reports",
    title: "Reading report: Understanding Media",
    author: "Sample author",
    date: "2026-10-30",
    summary: "Marshall McLuhan (1964) and why the medium is the message.",
    body: [
      "Main idea: a medium changes the scale and pace of human life, whatever content it carries.",
      "For media students: before analysing what a video says, ask what short video as a form does to attention and conversation.",
      "Limit: the argument can sound deterministic, leaving little room for how people adapt technologies to their own uses."
    ]
  },
  {
    id: "voice-notes-project",
    section: "Student projects",
    title: "Voice notes and family ties across borders",
    author: "Sample student team",
    date: "2026-10-12",
    summary: "A small interview study on how families stay close through audio.",
    body: [
      "Research question: how do families living in different countries use voice notes to keep a sense of presence?",
      "Method: semi-structured interviews, with consent, and a one-week media diary.",
      "This is a placeholder showing how a project can be presented: question, method, findings, reflection."
    ]
  },
  {
    id: "algorithm-literacy",
    section: "Topics",
    title: "What does it mean to be algorithm literate?",
    author: "Sample author",
    date: "2026-09-20",
    summary: "Knowing that feeds are ranked is only the first step.",
    body: [
      "Algorithm literacy means noticing that what appears on a feed has been selected, asking what signals drive that selection, and recognising what stays out of view.",
      "Try this: compare the same search on two accounts or devices and record the differences. Treat it as an observation, not as proof of how the system works."
    ]
  }
];

// Sample notes. Replace them with real ones, with each person's permission.
const TIPS = [
  { from: "Previous students", topic: "Reading",  text: "Write three lines after every reading: the claim, the evidence and your doubt. Your future self will thank you." },
  { from: "Previous students", topic: "Thesis",   text: "Choose a question you can answer with the time and access you really have." },
  { from: "Researchers",       topic: "Research", text: "Define your key terms early. 'Engagement' and 'community' can mean very different things." },
  { from: "Researchers",       topic: "Ethics",   text: "A public post is not automatically free to quote. Think about consent and anonymity before collecting data." },
  { from: "Previous students", topic: "Projects", text: "Keep a process diary. It turns into your methodology section." },
  { from: "Researchers",       topic: "Reading",  text: "Follow the bibliography of a good article. One source will lead you to ten better ones." }
];

// Reading room: add a shelf, or add links to an existing shelf.
const RESOURCES = [
  {
    shelf: "Seeing surveillance",
    about: "Visual and interactive ways into how the Panopticon was meant to watch.",
    links: [{
      title: "Virtual reality computer model of Bentham's Panopticon",
      by: "Myles Zhang",
      url: "https://myleszhang.org/2019/11/11/jeremy-bentham-panopticon-animation/",
      note: "An animation and 3D model that tests the design's sight lines and argues that total surveillance would have fallen short."
    }]
  },
  {
    shelf: "Architecture, history and power",
    about: "How researchers rebuild the design from historical plans, and what it tells us.",
    links: [{
      title: "Building Bentham's Panopticon",
      by: "The Digital Panopticon blog",
      url: "https://blog.digitalpanopticon.org/building-benthams-panopticon/",
      note: "Notes on reconstructing the unbuilt prison in 3D from Bentham's plans, with Foucault's ideas in view."
    }]
  }
];
