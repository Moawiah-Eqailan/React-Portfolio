const en = {
  lang: "en",
  dir: "ltr",

  meta: { title: "Moawiah Eqailan | Full-Stack Developer" },

  language: {
    switchText: "العربية",
    switchLang: "ar",
    switchLabel: "Switch to Arabic",
  },

  skipLink: "Skip to content",

  header: {
    logoName: "Moawiah",
    logoLabel: "Moawiah, home",
    primaryNav: "Primary navigation",
    nav: {
      Services: "Services",
      Skills: "Skills",
      Experience: "Experience",
      Projects: "Projects",
      Highlight: "About",
    },
    contact: "Contact",
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  hero: {
    status: "Available for opportunities",
    hello: "Hello, I'm",
    name: "Moawiah Eqailan",
    role: "Full-Stack Developer",
    description:
      "PHP Developer at Knowledge Beams, building user-centric web applications with PHP, Laravel, MySQL and React.",
    viewWork: "View my work",
    downloadCv: "Download CV",
    contactMe: "Contact me",
    socialLabel: "Social profiles",
  },

  services: {
    title: "Services",
    lead: "What I can build for you, end to end.",
    techLabel: (title) => `${title} technologies`,
    items: {
      web: {
        title: "Web Development",
        text: "Complete web applications, from requirements and design to development and delivery.",
      },
      front: {
        title: "Front End",
        text: "Responsive, user-friendly interfaces built with clean and appealing UI design.",
      },
      back: {
        title: "Back End",
        text: "Efficient server-side logic, REST APIs and integrations, including custom Moodle LMS development.",
      },
      db: {
        title: "Database",
        text: "SQL database design, integration and queries for efficient data handling.",
      },
    },
  },

  skills: {
    title: "Skills",
    lead: "The tools and methods I use every day.",
    filterLabel: "Filter skills",
    all: "All",
    groups: {
      frontend: { title: "Frontend", short: "Frontend" },
      backend: { title: "Backend and database", short: "Backend" },
      tools: { title: "Tools and environment", short: "Tools" },
      practices: { title: "Development practices", short: "Practices" },
    },
  },

  experience: {
    title: "Experience",
    lead: "Where I've worked and studied.",
    educationTitle: "Education",
    jobs: [
      {
        role: "PHP Developer",
        place: "Knowledge Beams, Amman, Jordan",
        date: "03/2025 – Present",
        points: [
          "Developed and maintained back-end systems for an e-learning platform in PHP, customizing and extending Moodle.",
          "Customized Moodle LMS plugins, enhanced features and configured the system to support educational needs.",
          "Managed and integrated databases with Moodle, writing queries for efficient data handling and performance.",
          "Completed individual tasks and took part in team projects, from requirement analysis to implementation.",
        ],
      },
      {
        role: "Full-Stack Web Development Trainee",
        place: "Orange Coding Academy, Amman, Jordan",
        date: "09/2024 – 01/2025",
        points: [
          "Front end: built interactive, responsive interfaces with HTML5, CSS3, JavaScript and React.js.",
          "Back end: developed applications with PHP and Laravel, focusing on data management and service integration.",
          "Database: created and ran MySQL queries for efficient data retrieval.",
          "Applied these skills in real-world team projects, integrating front-end and back-end systems.",
        ],
      },
    ],
    education: [
      {
        role: "Full-Stack Development Bootcamp",
        place: "Orange Coding Academy",
        date: "09/2024 – 01/2025",
        text: "Intensive Full-Stack Web Development course in collaboration with Simplon.co and Princess Sumaya University for Technology (PSUT).",
      },
      {
        role: "Bachelor's degree in Software Engineering",
        place: "Philadelphia University",
        date: "2019 – 2024",
        text: "Graduation project: Import X, built with ASP.NET Core 7. A platform that simplifies importing cars from the USA by guiding users through regulations and compliance with transparency and efficiency.",
      },
    ],
  },

  projects: {
    title: "Projects",
    leadWithVideos: "A few things I've built. Watch the demo or read the code.",
    leadSourceOnly:
      "A few things I've built. Open the source code to see how they work.",
    watchDemo: "Watch demo",
    sourceCode: "Source code",
    closeVideo: "Close video",
    watchAria: (title) => `Watch the ${title} demo`,
    screenshotAlt: (title) => `${title} screenshot`,
    techLabel: (title) => `${title} technologies`,
    dialogLabel: (title) => `${title} demo video`,
    iframeTitle: (title) => `${title} demo`,
    items: {
      gomovies: {
        title: "Go Movies",
        text: "A movie streaming website with dynamic content, movie categories, detailed movie pages and easy navigation. I worked on the front end, database integration and performance optimization.",
      },
      gamifytech: {
        title: "Gamify Tech",
        note: "Team of five",
        text: "A dynamic, responsive gaming accessories store. I worked on the front end, database integration and performance optimization to meet gamers' needs.",
      },
      moviemaze: {
        title: "Movie Maze",
        note: "Led a team of five as Scrum Master",
        text: "A movie website with a dynamic, responsive interface and real-time movie data from a custom API. I managed project progress and team collaboration.",
      },
    },
  },

  highlight: {
    title: "About me",
    summary:
      "I'm a Full-Stack Developer with a strong foundation in building user-centric web applications. I currently work as a PHP Developer at Knowledge Beams, and I'm passionate about writing clean, efficient code and delivering innovative solutions. I aim to grow within a dynamic, forward-thinking web development team.",
    items: [
      "Strong communication and teamwork skills.",
      "Proficient problem solver, adept at collaborating with diverse teams.",
      "Quick learner, open to feedback and committed to continuous growth.",
      "Skilled in time management, organization and task prioritization.",
    ],
  },

  testimonials: {
    title: "Reviews",
    lead: "What people say after working with me.",
    starsLabel: (rating) => `${rating} out of 5 stars`,
    items: {
      khalid: {
        name: "Khalid",
        feedback:
          "The programming service he provided was excellent. I highly recommend working with him!",
      },
      sarah: {
        name: "Sarah",
        feedback:
          "Quick to work and creative, communication was good, but there's always room for improvement.",
      },
      mahmoud: {
        name: "Mahmoud",
        feedback: "The project was delivered on time with high quality.",
      },
      laila: {
        name: "Laila",
        feedback:
          "The final result was very good, I will definitely work with him again.",
      },
    },
  },

  contact: {
    back: "Back to home",
    title: "Let's work together",
    lead: "Tell me about your project and I'll reply by email.",
    fields: {
      name: "Full name",
      email: "Email address",
      phone: "Phone number",
      subject: "Subject",
      message: "Your message",
    },
    send: "Send message",
    sending: "Sending…",
    errors: {
      name: "Enter your full name (at least 3 characters).",
      email: "Enter a valid email address, like name@example.com.",
      phone: "Enter a phone number with 8 to 15 digits.",
      subject: "Add a short subject.",
      message: "Write at least 10 characters so I understand your request.",
    },
    success: {
      title: "Message sent",
      text: "Thanks! I'll get back to you as soon as I can.",
      confirm: "Back to home",
    },
    failure: {
      title: "Message not sent",
      text: "Something went wrong while sending. Check your connection and try again, or email me directly.",
      confirm: "Try again",
      details: "Details",
    },
  },

  footer: {
    owner: "Moawiah Eqailan",
    location: "Jordan",
  },
};

export default en;