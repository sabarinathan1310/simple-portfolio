/**
 * Portfolio Data — Sabarinathan
 * All personal details, 7 projects, skills, and education.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Sabarinathan",
    initials: "S",
    role: "<Web Developer>",
    badge: "Open to Frontend & Software Roles / Internships",
    greeting: "Hi, I'm Sabarinathan.",
    headline: "Building clean, responsive web applications and practical software projects.",
    intro:
      "I am a passionate Computer Science Engineering graduate with a deep interest in building intelligent software solutions. My journey started with mastering core coding concepts in Java and Python, and expanded into responsive web applications, JavaScript tools, and AI-powered systems.",
    location: "Ariyalur, Tamilnadu",
    focus: "HTML5, CSS3, JavaScript, Python, Java",
    educationShort: "B.E. CSE (2022–2026) · Graduated",
    learning: "React.js & Node.js",
    email: "k.sabari.developer@gmail.com",
    phone: "+91 91594 29105",
    resumeUrl: "",
    socials: [
      { label: "GitHub", url: "https://github.com/sabarinathan1310", icon: "github" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/sabariengineer", icon: "linkedin" },
      { label: "Live Portfolio", url: "https://sabari-k.netlify.app/", icon: "globe" },
      { label: "Email", url: "mailto:k.sabari.developer@gmail.com", icon: "mail" },
    ],
  },

  about: {
    heading: "About Me",
    objective:
      "Seeking a challenging software engineering role or internship where I can apply my skills in front-end development, Python engineering, and AI chatbot creation to build modern, reliable, and scalable products.",
    story:
      "I thrive on translating complex logic into clean, robust code and love building systems that deliver impactful experiences. From responsive restaurant and catering websites deployed on Netlify to classic Canvas/Python games and computer vision applications, I enjoy learning by shipping real projects.",
    languages: ["Tamil (Native)", "English (Professional)"],
    hobbies: ["Practicing programming", "Browsing tech contents"],
    education: [
      {
        degree: "Bachelor of Engineering in Computer Science and Engineering",
        school: "Oxford Engineering College | Anna University",
        period: "2022 - 2026",
        details: "Trichy, Tamilnadu · Graduated: 2026",
      },
      {
        degree: "Higher Secondary School",
        school: "Kalaimagal Hr. Secondary School | Thular",
        period: "2021 - 2022",
        details: "Ariyalur, Tamilnadu · Completed",
      },
    ],
    experience: [
      {
        title: "Independent Frontend Projects",
        period: "Hands-on Practice & Deployment",
        bullets: [
          "Developed multiple responsive web applications using HTML5, CSS3, JavaScript, and WordPress.",
          "Used Git and GitHub for version control and project management.",
          "Deployed live web projects using Netlify and GitHub Pages.",
        ],
      },
    ],
  },

  skills: [
    {
      group: "Web Technologies",
      items: [
        { name: "HTML5", level: "Advanced" },
        { name: "CSS3", level: "Advanced" },
        { name: "JavaScript", level: "Intermediate" },
      ],
    },
    {
      group: "Programming Languages",
      items: [
        { name: "Python", level: "Advanced" },
        { name: "Java", level: "Intermediate" },
        { name: "C", level: "Basic" },
      ],
    },
    {
      group: "Database",
      items: [{ name: "MySQL", level: "Intermediate" }],
    },
    {
      group: "Tools & Workflow",
      items: [
        { name: "Git", level: "Advanced" },
        { name: "GitHub", level: "Advanced" },
        { name: "VS Code", level: "Advanced" },
        { name: "MS Excel", level: "Intermediate" },
      ],
    },
  ],

  projects: [
    {
      id: 5,
      title: "Spice Slice Restaurant",
      category: "Web Development",
      description:
        "A modern culinary restaurant web application featuring interactive digital menus, price tiers, and direct online food ordering.",
      details: [
        "Architected an interactive multi-course menu showcasing starters, main courses, and snacks with itemized pricing.",
        "Integrated direct online order pathways and location coordinates to streamline customer ordering workflows.",
        "Built with fully responsive CSS layout structures ensuring smooth cross-device browsing across desktop and mobile.",
      ],
      tech: ["HTML5", "CSS3", "Responsive Design", "Netlify"],
      image: "./images/spice-slice.webp",
      github: "https://github.com/sabarinathan1310/Spice_Slice_Restaurant",
      demo: "https://spice-slice.netlify.app/",
    },
    {
      id: 6,
      title: "CM to Inch Converter",
      category: "Web Development",
      description:
        "An interactive precision measurement utility providing instant real-time centimeter-to-inch mathematical conversions.",
      details: [
        "Implemented real-time mathematical conversion algorithms with two-decimal precision calculation.",
        "Engineered instant dynamic DOM manipulation to display conversion output with zero reload latency.",
        "Crafted a focused, mobile-friendly interface designed for rapid everyday unit calculation.",
      ],
      tech: ["JavaScript", "HTML5", "CSS3", "DOM Manipulation", "Netlify"],
      image: "./images/cm-to-inch.webp",
      github: "https://github.com/sabarinathan1310/cm_to_inch_converter",
      demo: "https://cm-to-inch-covertor.netlify.app/",
    },
    {
      id: 7,
      title: "HS Caterings",
      category: "Web Development",
      description:
        "An event planning and celebration management web application showcasing curated event experiences, services, testimonials, and direct booking pathways.",
      details: [
        "Designed curated event showcases covering birthday parties, weddings, corporate events, and private celebrations.",
        "Built a six-service offering section, client testimonials, and an interactive Lightbox photo gallery using WordPress and Elementor.",
        "Integrated direct WhatsApp, phone, and email inquiry pathways with responsive navigation, deployed on Netlify.",
      ],
      tech: ["WordPress", "Astra", "Elementor", "Responsive Design", "Netlify"],
      image: "./images/hs-caterings.webp",
      github: "https://github.com/sabarinathan1310/hs-catering",
      demo: "https://hs-catering.netlify.app/",
    },
    {
      id: 8,
      title: "Snake Game",
      category: "Games",
      description:
        "A classic arcade Snake Game built with vanilla JavaScript and HTML5 Canvas featuring grid-based movement, live score tracking, and pause controls.",
      details: [
        "Built a 500x500 HTML5 Canvas game board with arrow-key steering and dynamic food spawning.",
        "Implemented real-time score tracking, Spacebar pause/resume toggling, and boundary collision Game Over detection.",
        "Engineered with lightweight vanilla HTML5, CSS3, and JavaScript with zero external dependencies, deployed on Netlify.",
      ],
      tech: ["JavaScript", "HTML5 Canvas", "CSS3", "Netlify"],
      image: "./images/snake-game.webp",
      github: "https://github.com/sabarinathan1310/Snake-Game",
      demo: "https://simple-snake-games.netlify.app/",
    },
    {
      id: 1,
      title: "Finding Missing Person Using AI",
      category: "AI & ML",
      description:
        "Developed an advanced AI facial recognition system to search and identify missing persons from images.",
      details: [
        "Developed AI system to identify missing persons from images using facial recognition algorithms.",
        "Built deep learning face detection pipeline with preprocessing for varied lighting conditions to ensure high accuracy.",
      ],
      tech: ["Python", "OpenCV", "Face Recognition", "Deep Learning"],
      images: [
        "./images/missing-person-portal.webp",
        "./images/missing-person-admin.webp",
      ],
      github: "https://github.com/sabarinathan1310/Finding-Missing-Person-Using-AI",
      demo: "",
    },
    {
      id: 3,
      title: "Pong Game",
      category: "Games",
      description:
        "A simple two-player Pong Game built using Python's Turtle graphics module, recreating the classic arcade experience.",
      details: [
        "Built two-player local gameplay with responsive keyboard controls for paddle movement.",
        "Implemented real-time score tracking and dynamic ball speed scaling after paddle collisions.",
        "Configured game logic with a winning condition threshold declaring a winner at 10 points.",
      ],
      tech: ["Python", "Turtle Graphics", "Time Module"],
      image: "./images/pong-game.webp",
      thumbnailFit: "contain",
      thumbnailBackground: "#0b1d36",
      github: "https://github.com/sabarinathan1310/pong-game",
      demo: "",
    },
    {
      id: 4,
      title: "Breakout Game",
      category: "Games",
      description:
        "A classic arcade Breakout Game developed using Python and Pygame featuring full physics and collision detection.",
      details: [
        "Developed brick wall grid generator rendering 60 destroyable bricks across 10 columns and 6 rows.",
        "Engineered real-time collision detection logic handling ball bounces off the paddle, wall, and brick boundaries.",
        "Built automated game status flow orchestrating Game Over and Win screen states running at 60 FPS.",
      ],
      tech: ["Python", "Pygame"],
      image: "./images/breakout-game.webp",
      thumbnailFit: "contain",
      thumbnailBackground: "#000000",
      github: "https://github.com/sabarinathan1310/break-out-game",
      demo: "",
    },
  ],
};
