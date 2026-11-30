/* --------------------------------------------------------------------------
   EDIT YOUR DETAILS HERE
   Everything visible on the site is rendered from this single file:
   name, tagline, links, projects, and writing. Replace the placeholder
   values below with your own.
   -------------------------------------------------------------------------- */

window.SITE = {
  name: "Alan Bang",
  role: "Designer & Developer",
  tagline: "I design and build calm, useful software for the web.",
  email: "alan.bang@outlook.com",

  socials: [
    { label: "GitHub", url: "https://github.com/your-handle" },
    { label: "LinkedIn", url: "https://linkedin.com/in/your-handle" },
    { label: "X", url: "https://x.com/your-handle" },
    { label: "Email", url: "mailto:alan.bang@outlook.com" }
  ],

  navigation: [
    {
      label: "About",
      href: "about.html",
      description: "Background, approach, and a few quick facts."
    },
    {
      label: "Work",
      href: "work.html",
      description: "Selected projects and the thinking behind them."
    },
    {
      label: "Writing",
      href: "writing.html",
      description: "Notes on design, code, and process."
    },
    {
      label: "Contact",
      href: "contact.html",
      description: "Start a conversation."
    }
  ],

  about: {
    lede: "A short introduction goes here — who you are and what you care about.",
    paragraphs: [
      "Replace this paragraph with a few sentences about your background: what you do, the kinds of problems you like to solve, and how you arrived at this work.",
      "A second paragraph can describe your approach — how you collaborate, what you value in a project, or the tools you reach for most often.",
      "Keep it brief. Two or three short paragraphs are usually enough for a personal site."
    ],
    facts: [
      { label: "Based in", value: "Your City, Country" },
      { label: "Focus", value: "Product design, front-end engineering" },
      { label: "Currently", value: "Open to new projects" },
      { label: "Elsewhere", value: "Reading, running, film photography" }
    ]
  },

  projects: [
    {
      name: "Project One",
      year: "2025",
      description:
        "A sentence or two about the problem, your role, and what made the work interesting.",
      tags: ["Product design", "Front-end"],
      link: { label: "View project", url: "#" }
    },
    {
      name: "Project Two",
      year: "2024",
      description:
        "Replace this with a short case-study summary. Keep the focus on outcomes rather than a list of features.",
      tags: ["Design system", "Web"],
      link: { label: "View project", url: "#" }
    },
    {
      name: "Project Three",
      year: "2023",
      description:
        "Another placeholder project. Two or three strong examples are better than a long archive.",
      tags: ["Brand", "Interface"],
      link: { label: "View project", url: "#" }
    }
  ],

  writing: {
    lede: "Occasional notes on design, engineering, and the habits in between.",
    posts: [
      {
        date: "Nov 2025",
        title: "An essay title goes here",
        description: "A short line describing what this piece is about.",
        url: "#"
      },
      {
        date: "Aug 2025",
        title: "Another piece of writing",
        description: "Swap these entries for links to your own posts.",
        url: "#"
      },
      {
        date: "Apr 2025",
        title: "Notes from a recent project",
        description: "A placeholder entry for a longer reflection.",
        url: "#"
      },
      {
        date: "Jan 2025",
        title: "On working slowly",
        description: "A short placeholder description for this post.",
        url: "#"
      }
    ]
  },

  contact: {
    lede: "If you would like to work together, or simply say hello, email is the best way to reach me.",
    note: "I read every message and usually reply within a few days."
  }
};
