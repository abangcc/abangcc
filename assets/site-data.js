/* --------------------------------------------------------------------------
   EDIT YOUR DETAILS HERE
   Everything visible on the site is rendered from this single file:
   name, tagline, links, projects, and writing. Replace the placeholder
   values below with your own.
   -------------------------------------------------------------------------- */

window.SITE = {
  name: "Alan Bang",
  role: "Software Engineer & Independent Builder",
  tagline:
    "I build practical software, write about engineering and learning, and turn personal systems into calm, useful tools.",
  email: "alan.bang@outlook.com",

  socials: [
    { label: "GitHub", url: "https://github.com/abangcc" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/abangcc/" },
    { label: "X", url: "https://x.com/abangcc8" },
    { label: "Email", url: "mailto:alan.bang@outlook.com" }
  ],

  navigation: [
    {
      label: "About",
      href: "about.html",
      description: "Background, focus, and how I think about building software."
    },
    {
      label: "Work",
      href: "work.html",
      description: "Selected projects, tools, and technical writing."
    },
    {
      label: "Writing",
      href: "writing.html",
      description: "Notes on software, learning, habits, and independent thinking."
    },
    {
      label: "Contact",
      href: "contact.html",
      description: "Start a conversation or share an idea."
    }
  ],

  about: {
    lede: "I am a software engineer focused on building reliable tools, personal knowledge systems, and practical web products.",
    paragraphs: [
      "My work sits between software engineering and independent product thinking: I like turning unclear daily problems into small, usable systems. That includes personal knowledge tools, structured writing workflows, and web applications that stay simple enough to maintain.",
      "I am especially interested in how people learn, focus, and express technical ideas clearly. Writing and building are not separate for me; they are ways of testing whether an idea is actually understood.",
      "This site is the public English-facing space for selected projects, technical notes, and longer-form thinking. More personal daily reflections live in the Chinese journal."
    ],
    facts: [
      { label: "Based in", value: "Beijing, China" },
      { label: "Focus", value: "Software engineering, web tools, knowledge systems" },
      { label: "Currently", value: "Building learning and writing workflows" },
      { label: "Elsewhere", value: "Reading, running, journaling, side projects" }
    ]
  },

  projects: [
    {
      name: "hbshun.journal",
      year: "2026",
      description:
        "A structured personal journal built around a custom note format, UUID-based chapters, and a small static publishing workflow for daily reflection and long-form thinking.",
      tags: ["Knowledge system", "Structured writing", "Static publishing"],
      link: { label: "Read the journal", url: "https://hbshun.com/blog/" }
    },
    {
      name: "abangcc",
      year: "2026",
      description:
        "A lightweight English personal site for selected work, writing, and contact. The design keeps the focus on clear writing, simple navigation, and fast loading.",
      tags: ["Personal site", "Web", "Writing"],
      link: { label: "View site", url: "https://abangcc.com/" }
    },
    {
      name: "Technical notes",
      year: "Ongoing",
      description:
        "A growing collection of engineering notes and learning reflections, separated from personal journaling so technical writing can develop with its own structure and depth.",
      tags: ["Engineering", "Learning", "Technical writing"],
      link: { label: "Explore writing", url: "writing.html" }
    }
  ],

  writing: {
    lede: "Selected notes on software, learning, focus, and building small systems that support clear thinking.",
    posts: [
      {
        date: "2026",
        title: "Structured journaling as a thinking system",
        description:
          "Why a diary becomes more useful when entries have stable IDs, clear structure, and a simple publishing path.",
        url: "https://hbshun.com/blog/"
      },
      {
        date: "2025",
        title: "Where does the time go?",
        description:
          "A personal audit of attention, games, and daily habits, written as a way to understand how small distractions shape a larger life.",
        url: "https://hbshun.com/blog/"
      },
      {
        date: "2024",
        title: "Why I uninstalled Xiaohongshu",
        description:
          "A short reflection on attention, comparison, and choosing fewer inputs that quietly drain focus.",
        url: "https://hbshun.com/blog/"
      },
      {
        date: "2023",
        title: "What I want from a knowledge base",
        description:
          "Notes on personal knowledge management, writing, and building tools that match the way thinking actually happens.",
        url: "https://hbshun.com/blog/"
      }
    ]
  },

  contact: {
    lede: "If you want to talk about software, learning systems, writing, or a small project idea, email is the best place to reach me.",
    note: "I read every message and usually reply within a few days."
  }
};
