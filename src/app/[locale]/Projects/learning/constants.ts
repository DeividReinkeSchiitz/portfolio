import type { LearningMobileProject, LearningOtherProject, LearningWebsiteProject } from "./types";

export const LEARNING_WEBSITE_PROJECTS: LearningWebsiteProject[] = [
  {
    id: "admin-panel",
    name: "Administrator Panel",
    tagline: "Client management dashboard for weekly reports & artwork",
    description:
      "Administrative panel model developed to <span>meet the need</span> to save weekly reports and " +
      "artwork related to each client. Features a clean dashboard with data tables, file uploads, " +
      "user authentication, and role-based access control — all powered by a Firebase backend " +
      "with real-time data sync and cloud storage integration.",
    image: "admin_panel.svg",
    icon: "/projects/admin-panel-icon.svg",
    live: "https://azonfunction.firebaseapp.com/Login#/",
    github: "https://github.com/DeividReinkeSchiitz/AdminPanel",
    color: "#FF8F00",
    role: "Front-End Developer",
    highlights: [
      "Built a full CRUD dashboard for managing client reports and artwork assets",
      "Implemented Firebase Auth with role-based access for admin and viewer roles",
      "Real-time data synchronization using Firestore listeners",
      "Material UI design system for a polished, consistent interface",
      "File upload pipeline with Firebase Storage for artwork management",
    ],
    stacks: [
      {
        name: "Firebase",
        description: "Backend Tool",
        icon: "firebase.svg",
        color: "#FF8F00",
      },
      {
        name: "React",
        description: "Javascript Library",
        icon: "react.svg",
        color: "#58C4DC",
      },
      {
        name: "Material UI",
        description: "React UI Framework",
        icon: "materialui.svg",
        color: "#0073E6",
      },
      {
        name: "Styled-Components",
        description: "CSS in JS",
        icon: "styled.svg",
        color: "#F456FF",
      },
      {
        name: "TypeScript",
        description: "Javascript Superset",
        icon: "typescript.svg",
        color: "#3178C6",
      },
    ],
  },
  {
    id: "portfolio",
    name: "Portfolio",
    tagline: "Personal developer portfolio with stunning animations",
    description:
      "My personal developer portfolio, designed to showcase my <span>projects</span> and the " +
      "technologies I <span>specialize</span> in. Built with Next.js and deployed on Oracle Cloud, " +
      "featuring smooth page transitions, responsive design, animated backgrounds with motion, " +
      "and a carefully crafted UI that represents my work and personality as a developer.",
    image: "portfolio.svg",
    icon: "/projects/portfolio-icon.svg",
    live: "https://schiitz.com",
    github: "https://github.com/DeividReinkeSchiitz/portpofio",
    color: "#A35139",
    role: "Full-Stack Developer",
    highlights: [
      "Server-side rendered with Next.js for optimal performance and SEO",
      "Custom animated background using Three.js and React Three Fiber",
      "Framer Motion page transitions and micro-interactions throughout",
      "Self-hosted on Oracle Cloud with custom domain and CI/CD pipeline",
      "Fully responsive design from mobile to ultrawide displays",
    ],
    stacks: [
      {
        name: "React",
        description: "Javascript Library",
        icon: "react.svg",
        color: "#58C4DC",
      },
      {
        name: "TypeScript",
        description: "Javascript Superset",
        icon: "typescript.svg",
        color: "#3178C6",
      },
      {
        name: "Tailwind CSS",
        description: "Utility-first CSS",
        icon: "tailwind.svg",
        color: "#0ea5e9",
      },
      {
        name: "Next.js",
        description: "React Framework",
        icon: "next.svg",
        color: "#212121",
      },
      {
        name: "Oracle Cloud",
        description: "Cloud Service",
        icon: "oracle.svg",
        color: "#f22327",
      },
    ],
  },
  {
    id: "twitter-clone",
    name: "Twitter Clone",
    tagline:
      "Full-featured social media clone for learning modern web patterns",
    description:
      "Twitter clone project created to learn new technologies, libraries and project structure. " +
      "Implements the core Twitter experience: a timeline feed, tweet creation, likes, retweets, " +
      "user profiles, and a responsive layout that mirrors the real platform — all built with " +
      "React and Styled-Components to master component architecture at scale.",
    image: "twitter_clone.svg",
    icon: "/projects/twitter-clone-icon.svg",
    live: "https://stoic-northcutt-31c14a.netlify.app/",
    github: "https://github.com/DeividReinkeSchiitz/TwitterClone",
    color: "#1DA1F2",
    role: "Front-End Developer",
    highlights: [
      "Replicated core Twitter UI: timeline, tweet compose, user profiles, likes & retweets",
      "Component-driven architecture with reusable, composable React components",
      "Styled-Components for scoped CSS with theme support",
      "Responsive layout matching the real Twitter breakpoints",
      "Deployed on Netlify with continuous deployment from GitHub",
    ],
    stacks: [
      {
        name: "React",
        description: "Javascript Library",
        icon: "react.svg",
        color: "#58C4DC",
      },
      {
        name: "Styled-Components",
        description: "CSS in JS",
        icon: "styled.svg",
        color: "#F456FF",
      },
      {
        name: "TypeScript",
        description: "Javascript Superset",
        icon: "typescript.svg",
        color: "#3178C6",
      },
    ],
  },
];

export const LEARNING_MOBILE_PROJECTS: LearningMobileProject[] = [
  {
    id: "qacademic",
    name: "Qacademic",
    tagline: "Academic grade tracker & material downloader for students",
    description:
      "Mobile <span>App</span> made to visualize grades and download class material by high school " +
      "students from a Federal Institute in Brazil. The <span>server</span> was built by " +
      "<span>Web Scraping</span> the official website from the Institution, exposing a clean REST API " +
      "that the mobile client consumes. Students can check grades, absences, and download PDF materials " +
      "directly from their phones — replacing a clunky desktop-only portal with a fast, offline-capable " +
      "mobile experience.",
    icon: "qacademic_icon.svg",
    images: ["/qacademic1.svg", "/qacademic2.svg", "/qacademic3.svg"],
    github: "https://github.com/DeividReinkeSchiitz/Qacademic",
    color: "#04B84F",
    role: "Full-Stack Developer",
    highlights: [
      "Built a custom web scraping server in Node.js to extract grades and class material from the institution portal",
      "Designed an offline-first architecture so students can check grades without connectivity",
      "Handled authentication flow mirroring the institution's session-based login",
      "Implemented PDF download and local file caching for class materials",
      "Used by students of a Brazilian Federal Institute",
    ],
    stacks: [
      {
        name: "React Native",
        description: "Mobile Framework",
        icon: "react.svg",
        color: "#58C4DC",
      },
      {
        name: "TypeScript",
        description: "Javascript Superset",
        icon: "typescript.svg",
        color: "#3178C6",
      },
      {
        name: "Node.js",
        description: "Backend Runtime",
        icon: "node.svg",
        color: "#3C873A",
      },
      {
        name: "Web Scraping",
        description: "Data Extraction",
        icon: "web_scraping.svg",
        color: "#FF8F00",
      },
      {
        name: "CRUD",
        description: "Create | Read | Update | Delete",
        icon: "crud.svg",
        color: "#5C7CFA",
      },
    ],
  },
  {
    id: "pill-dispenser",
    name: "Pill Dispenser",
    tagline: "IoT medication management with hardware integration",
    description:
      "The Pill Dispenser Medication App is a <span>Mobile</span> project built on a " +
      "<span>Firebase Function</span> backend. It is designed to integrate " +
      "seamlessly with <span>hardware</span> dispensers powered by " +
      "ESP32, Arduino, or ARM processors, ensuring <span>efficient</span> and " +
      "reliable medication management. The app handles scheduling, push notifications, " +
      "dosage tracking, and real-time syncing with physical dispenser units — bridging " +
      "the gap between software and embedded systems.",
    icon: "pill_icon.svg",
    images: ["/pill1.svg", "/pill2.svg", "/pill3.svg"],
    github: "https://github.com/DeividReinkeSchiitz/PillDispenser",
    color: "#2274A1",
    role: "Full-Stack & IoT Developer",
    highlights: [
      "Integrated with ESP32 / Arduino hardware dispensers via Firebase real-time database",
      "Built serverless backend with Firebase Functions for scheduling and push notifications",
      "Implemented medication schedule management with recurring dosage support",
      "Real-time sync between the app and physical dispenser hardware",
      "Designed intuitive UI with medication history and adherence tracking",
      "Expo-based development for rapid iteration and OTA updates",
    ],
    stacks: [
      {
        name: "React Native",
        description: "Mobile Framework",
        icon: "react.svg",
        color: "#58C4DC",
      },
      {
        name: "Firebase",
        description: "Backend & Realtime DB",
        icon: "firebase.svg",
        color: "#FF8F00",
      },
      {
        name: "TypeScript",
        description: "Javascript Superset",
        icon: "typescript.svg",
        color: "#3178C6",
      },
      {
        name: "Node.js",
        description: "Serverless Functions",
        icon: "node.svg",
        color: "#3C873A",
      },
      {
        name: "Expo",
        description: "Ecosystem of Tools",
        icon: "/expo.png",
        color: "#000000",
      },
      {
        name: "Styled-Components",
        description: "CSS in JS",
        icon: "styled.svg",
        color: "#F456FF",
      },
      {
        name: "CRUD",
        description: "Create | Read | Update | Delete",
        icon: "crud.svg",
        color: "#5C7CFA",
      },
    ],
  },
  {
    id: "covid-data-view",
    name: "Covid Data View",
    tagline: "Real-time pandemic statistics tracker",
    description:
      "Unofficial App made during quarantine to see Covid <span>Statistics</span> in real time. " +
      "Created over an <span>open source</span> Rapid API interface, pulling live data for cases, " +
      "deaths, recoveries, and vaccination progress across countries. Features include interactive " +
      "charts, country comparison, and historical data visualization — built as a learning project " +
      "that turned into a genuinely useful tool during the pandemic.",
    icon: "covid.svg",
    images: ["/covid1.svg", "/covid2.svg", "/covid3.svg"],
    github: "https://github.com/DeividReinkeSchiitz/covid-19",
    color: "#A90714",
    role: "Mobile Developer",
    highlights: [
      "Consumed a public REST API with real-time worldwide pandemic data",
      "Built interactive data visualization with charts and country comparison",
      "Implemented search and filtering across 200+ countries",
      "Created during the COVID-19 quarantine as a practical learning project",
      "Expo-based for quick deployment and cross-platform support",
    ],
    stacks: [
      {
        name: "React Native",
        description: "Mobile Framework",
        icon: "react.svg",
        color: "#58C4DC",
      },
      {
        name: "TypeScript",
        description: "Javascript Superset",
        icon: "typescript.svg",
        color: "#3178C6",
      },
      {
        name: "Expo",
        description: "Ecosystem of Tools",
        icon: "/expo.png",
        color: "#686868",
      },
      {
        name: "CRUD",
        description: "REST API Integration",
        icon: "crud.svg",
        color: "#5C7CFA",
      },
    ],
  },
];

export const LEARNING_OTHER_PROJECTS: LearningOtherProject[] = [
  {
    id: 1,
    name: "Structured C code",
    description:
      "Foundation is crucial. Creation of a well-structured C project that adheres to <span>Unix-style</span>. Logs, Test, error handler, bash scripts, bins, static and dynamic libraries, make files and <span>Data Structures</span>.",
    category: "backend",
    image: "/c_code.png",
    icon: "/c.svg",
    color: "#5C6BC0",
    stacks: [
      "C",
      "Unix",
      "Backend",
      "Makefile",
      "Bash",
      "Data Structures",
      "Static Libraries",
      "Dynamic Libraries",
      "Logs",
      "Google Test",
      "Error Handler",
      "Valgrind",
      "GDB",
    ],
    github: "https://github.com/DeividReinkeSchiitz/vm",
    details: {
      fullDescription:
        "A comprehensive C project demonstrating professional software engineering practices with Unix-style architecture. This project showcases proper project structure, testing frameworks, debugging tools, and library management.",
      features: [
        "Well-organized Unix-style project structure",
        "Static and dynamic library implementations",
        "Comprehensive logging system",
        "Google Test integration for unit testing",
        "Custom error handling mechanisms",
        "Makefile automation for build process",
        "Bash scripts for development workflows",
        "Memory leak detection with Valgrind",
        "Advanced debugging with GDB",
      ],
      challenges: [
        "Implementing robust error handling in C",
        "Managing memory efficiently without leaks",
        "Creating reusable static and dynamic libraries",
        "Writing comprehensive test coverage",
      ],
      learnings: [
        "Deep understanding of C memory management",
        "Unix system programming practices",
        "Professional code organization and structure",
        "Advanced debugging techniques",
      ],
    },
  },
  {
    id: 2,
    name: "Comportc",
    description:
      "This software is built using <span>Electron</span> and a C++ library with Node.js native addons. It allows for reading and writing to a serial COM port, similar to the <span>Arduino IDE's</span> monitor, but it is not integrated. It is useful for testing software on ARM, Arduino, and ESP devices.",
    category: "tool",
    image: "/comportc.png",
    icon: "/comportc_icon.png",
    color: "#7F6FED",
    stacks: [
      "C++",
      "Node.js",
      "Electron",
      "Node Addons",
      "Windows",
      "Hardware",
      "Npm Package",
    ],
    live: "https://github.com/DeividReinkeSchiitz/Comportc/releases/tag/v1.2.2",
    github: "https://github.com/DeividReinkeSchiitz/Comportc",
    details: {
      fullDescription:
        "A desktop application combining Electron with native C++ Node.js addons to provide serial communication capabilities for hardware development. Perfect for debugging and testing microcontroller projects.",
      features: [
        "Serial COM port communication",
        "Cross-platform desktop application with Electron",
        "Native C++ performance through Node.js addons",
        "Real-time data monitoring",
        "Support for ARM, Arduino, and ESP devices",
        "User-friendly interface for hardware debugging",
      ],
      challenges: [
        "Bridging C++ native code with Node.js",
        "Managing serial port communication reliably",
        "Creating a responsive Electron UI",
        "Handling different hardware protocols",
      ],
      learnings: [
        "Node.js native addon development",
        "Electron desktop application architecture",
        "Serial communication protocols",
        "Cross-platform compatibility considerations",
      ],
    },
  },
  {
    id: 3,
    name: "Firebase Functions Template",
    description:
      "Firebase Functions template includes the necessary setup for writing, deploying, and testing <span>serverless functions</span>. It uses the Cloud Functions for Firebase SDK to handle events triggered by <span>Firebase services</span>.",
    category: "template",
    image: "/firebase.png",
    icon: "/firebase.svg",
    color: "#FFCA28",
    stacks: ["Firebase", "Javascript", "Controller", "Authentication", "CRUD"],
    github: "https://github.com/DeividReinkeSchiitz/FirebaseFunctionsTemplate",
    details: {
      fullDescription:
        "A production-ready template for Firebase Cloud Functions that provides a solid foundation for building serverless backend applications. Includes authentication, CRUD operations, and proper project structure.",
      features: [
        "Pre-configured Firebase Functions setup",
        "Authentication middleware",
        "CRUD operation templates",
        "Controller-based architecture",
        "Environment configuration management",
        "Error handling patterns",
        "Testing setup",
      ],
      challenges: [
        "Designing scalable serverless architecture",
        "Implementing efficient cold start strategies",
        "Managing Firebase service integrations",
      ],
      learnings: [
        "Serverless architecture patterns",
        "Firebase ecosystem integration",
        "Cloud function optimization",
      ],
    },
  },
  {
    id: 4,
    name: "Postgres Node.js Template",
    description:
      "This template provides a structure for a <span>Node.js application</span> that connects to a PostgreSQL database using the pg library. It includes basic <span>CRUD operations</span>, an environment configuration setup, and a lightweight structure for scalability.",
    category: "template",
    image: "/sql_node.svg",
    icon: "/postgres.svg",
    color: "#008BB9",
    stacks: [
      "Postgres",
      "Node.js",
      "Javascript",
      "Backend",
      "PG",
      "Express",
      "CRUD",
      "Environment",
      "Sequelize",
    ],
    github: "https://github.com/DeividReinkeSchiitz/FirebaseFunctionsTemplate",
    details: {
      fullDescription:
        "A comprehensive Node.js template for PostgreSQL-based applications. Features Express server setup, database connection management, CRUD operations, and Sequelize ORM integration for scalable backend development.",
      features: [
        "PostgreSQL connection with pg library",
        "Express.js server configuration",
        "Sequelize ORM integration",
        "Complete CRUD operation examples",
        "Environment variable management",
        "Database migration support",
        "RESTful API structure",
      ],
      challenges: [
        "Designing efficient database schemas",
        "Implementing connection pooling",
        "Managing database migrations",
      ],
      learnings: [
        "PostgreSQL advanced features",
        "ORM patterns and best practices",
        "Database performance optimization",
      ],
    },
  },
  {
    id: 5,
    name: "Window NPM Package",
    description:
      "An NPM package built with a <span>Node.js addon</span> written in C++ that integrates functionalities from the Windows API (windows.h). This package provides tools for advanced <span>Windows system manipulation</span>, including posting messages, writing values to memory, capturing screenshots, moving the mouse, setting windows to the foreground, and more.",
    category: "library",
    image: "/npm_back.svg",
    icon: "/npm.svg",
    color: "#CB3837",
    stacks: [
      "C++",
      "Node.js",
      "Node Addons",
      "NPM Package",
      "Memory",
      "Window Manipulation",
    ],
    live: "https://www.npmjs.com/package/windowcpp",
    details: {
      fullDescription:
        "A powerful NPM package that bridges Node.js with Windows API through native C++ addons, enabling advanced Windows system manipulation and automation directly from JavaScript/TypeScript applications.",
      features: [
        "Windows API integration via C++ addons",
        "Window manipulation (foreground, position, size)",
        "Mouse and keyboard automation",
        "Memory reading and writing capabilities",
        "Screenshot capture functionality",
        "Message posting to Windows",
        "Published on NPM for easy installation",
      ],
      challenges: [
        "Integrating Windows API with Node.js safely",
        "Managing memory across JavaScript and C++ boundaries",
        "Ensuring cross-version Windows compatibility",
        "Handling permissions and security considerations",
      ],
      learnings: [
        "Windows API programming",
        "Advanced C++ and Node.js integration",
        "NPM package development and publishing",
        "System-level programming concepts",
      ],
    },
  },
];
