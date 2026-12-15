const CONTENT = {

  /* ---------- Basics ---------- */
  firstName: "Jaskarn",               // shown on the first line of the big hero title
  lastName: "Singh",                 // shown on the second line, italic + gold
  monogram: "",                     // big outline letter behind the hero. Empty = first letter of firstName
  pageTitle: "",                    // browser tab title. Empty = "First Last"
  available: true,                  // shows the green "Available for work" dot in the nav
  availableText: "Available for work",

  /* ---------- Hero (top of page) ---------- */
  heroEyebrow: "Information Technology · Dallas, TX · University of North Texas",
  heroDescription:
    "I can do a bit of everything from writing code to managing systems and hardware.",
  heroPrimaryButton: { text: "View My Work", link: "#projects" },
  heroSecondaryButton: { text: "Let's Talk", link: "#contact" },

  /* ---------- 01 · About ---------- */
  about: {
    title: "The Person",
    // Put your photo in the "assets" folder and write its file name here,
    // e.g. "assets/photo.jpg". Leave "" to show an empty placeholder frame.
    photo: "",
    photoCaption: "Jaskarn Singh, Dallas",
    intro: "Let's make a <em>bigger impact</em> together",
    paragraphs: [
      "Currently a student at UNT",
      "I love dealing with hardware when I can, though I do find myself working more on software.",
      "Outside of being an IT student and enthusiast, I spend quite a bit of time researching finance and economics."
    ],
    // Four stat boxes. "suffix" is the small gold symbol (+, ×, %, etc.)
    stats: [
      { number: "1", suffix: "+", label: "Projects shipped" },
      { number: "1", suffix: "×", label: "Dean's list" },
      { number: "3", suffix: "%", label: "President's list" },
      { number: "3.82", suffix: "×", label: "Cumulative GPA" }
    ]
  },

  /* ---------- 02 · Stack / Skills ---------- */
  skills: {
    title: "What I Use",
    // Up to three columns look best. "level" is the small text on the right.
    groups: [
      {
        name: "Languages",
        items: [
          { name: "Skill", level: "Advanced" },
          { name: "Skill", level: "Proficient" },
          { name: "Skill", level: "Familiar" }
        ]
      },
      {
        name: "Frameworks & Libraries",
        items: [
          { name: "Skill", level: "Advanced" },
          { name: "Skill", level: "Proficient" },
          { name: "Skill", level: "Familiar" }
        ]
      },
      {
        name: "Tools & Platforms",
        items: [
          { name: "Skill", level: "Daily" },
          { name: "Skill", level: "Proficient" },
          { name: "Skill", level: "Familiar" }
        ]
      }
    ]
  },

  /* ---------- 03 · Work / Projects ---------- */
  projects: {
    title: "Selected Projects",
    items: [
      {
        year: "2026",
        title: "Project Name<br>Subtitle",        // <br> splits it onto two lines
        description: "A short description of what the project is and why it matters.",
        bullets: [
          "What you did or achieved (include a number if you can).",
          "Another highlight — tech challenge, result, or scale."
        ],
        tech: ["Tech", "Tech", "Tech"],
        badges: ["Your Role", "Category"],
        // Button on the right. Use a GitHub repo, live demo, or a file in assets/.
        // Leave link "" to show the button greyed out with the hint below it.
        link: { text: "↓ Source Files", url: "", hint: "Available soon" }
      },
      {
        year: "2025",
        title: "Project Name<br>Subtitle",
        description: "A short description of what the project is and why it matters.",
        bullets: [
          "What you did or achieved.",
          "Another highlight."
        ],
        tech: ["Tech", "Tech"],
        badges: ["Solo Build"],
        link: { text: "View on GitHub →", url: "https://github.com/your-username/your-repo", hint: "" }
      }
    ]
  },

  /* ---------- 04 · Experience & Education ---------- */
  experience: {
    title: "Where I've Been",
    items: [
      {
        period: "Month 2023 — Present",
        type: "Full-time · Denton, TX",
        role: "Student",
        company: "UNT",
        points: [
          "Obtained skills relevant to today's technological infrastructure.",
          "Building a shippable product for a Dallas-based client in healthcare."
        ]
      },
      {
        period: "2021-2023",
        type: "Highland Village, TX",
        role: "Med",
        company: "Eyecare",
        points: [
          "Treating patients and making an impact in the local community."
        ]
      }
    ]
  },

  /* ---------- 05 · Contact ---------- */
  contact: {
    title: "Get In Touch",
    heading: "Let's build<br><em>something</em><br>together.",
    blurb: "A sentence about what opportunities you're open to.",
    // Rows in the contact list. Add/remove freely.
    // "url" makes the value a link (use "mailto:" for email, "tel:" for phone).
    links: [
      { label: "Email",    value: "jaskarnsingh647@gmail.com",            url: "jaskarnsingh647@gmail.com" },
      { label: "Phone",    value: "(209) 696-7439",             url: "" },
      { label: "LinkedIn", value: "will add later", url: "https://linkedin.com" },
      { label: "GitHub",   value: "will add later",    url: "https://github.com" },
      { label: "Resume",   value: "Download PDF",                url: "assets/resume.pdf" },
      { label: "Location", value: "Dallas, TX",                    url: "" }
    ],
    // The contact form. GitHub Pages can't send email by itself, so either:
    //  (a) leave formEndpoint "" — the form opens the visitor's email app,
    //      pre-filled and addressed to formEmail; or
    //  (b) create a free form at https://formspree.io and paste its URL here
    //      (looks like "https://formspree.io/f/abcdwxyz") so messages
    //      arrive in your inbox directly.
    formEmail: "jaskarnsingh647@gmail.com",
    formEndpoint: "",
    sentMessage: "Message received — I'll get back to you shortly."
  },

  /* ---------- Footer ---------- */
  footerEmail: "jaskarnsingh647@gmail.com"
};
