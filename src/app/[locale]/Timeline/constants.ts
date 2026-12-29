import { BriefcaseBusiness, FolderKanban, GraduationCap, Trophy, type LucideIcon } from "lucide-react";
import { colors } from "@/app/colors";
import type { IconConfig } from "@/app/components/PageHeader/types";
import type { TimelineEvent } from "./types";

export const TIMELINE_HEADER_ICONS = [
  {
    src: "/path.svg",
    className: "absolute -right-20 -top-4 hidden h-16 w-20 md:block",
  },
] satisfies readonly IconConfig[];

export const TIMELINE_EVENT_ICONS = {
  work: BriefcaseBusiness,
  education: GraduationCap,
  project: FolderKanban,
  achievement: Trophy,
} satisfies Record<TimelineEvent["type"], LucideIcon>;

export const technologyColors: Record<string, string> = colors;

export const FLEYE_EVENT_ID = 0;
export const FLEYE_CORE_TECHNOLOGIES = ["TypeScript", "Node.js", "NestJS", "AWS", "MongoDB", "React Native"];
export const UFMS_EVENT_ID = 2;
export const IFMT_ENGINEERING_EVENT_ID = 12;
export const IFMT_TECHNICIAN_EVENT_ID = 10;
export const BRBYTE_EVENT_ID = 3;
export const BRBYTE_CORE_TECHNOLOGIES = ["C", "PostgreSQL", "Linux", "TypeScript", "React", "React Native"];
export const AZON_EVENT_ID = 5;
export const AZON_CORE_TECHNOLOGIES = ["React", "Node.js", "TypeScript", "WordPress", "Firebase", "Figma"];

export const timelineData: TimelineEvent[] = [
  {
    id: FLEYE_EVENT_ID,
    section: "professional",
    year: "2025 – Present",
    title: "Full-Stack Developer",
    company: "Fleye",
    image: "/fleye.webp",
    description:
      "Full-stack development for digital products, covering cross-platform mobile apps (React Native/Expo), serverless NestJS backends on AWS, monorepo architecture, CI/CD pipelines, and observability practices. Contributed to the development and release of Capela (350K+ users), contributed extensively to IELB+, and developed a translation system for INT6.",
    type: "work",
    technologies: [
      "React Native",
      "Expo",
      "Expo Router",
      "Zustand",
      "NestJS",
      "Node.js",
      "TypeScript",
      "DDD",
      "Clean Architecture",
      "TDD",
      "AWS Lambda",
      "AWS CDK",
      "AWS Cognito",
      "AWS S3",
      "AWS SNS",
      "AWS SQS",
      "AWS EventBridge",
      "MongoDB",
      "Docker",
      "Turborepo",
      "CI/CD",
      "Jest",
      "Pactum",
      "Tailwind CSS",
      "Sentry",
      "PostHog",
      "ESLint",
      "Prettier",
      "Git/GitHub",
    ],
    location: "Remote · Brazil",
    details: {
      fullDescription:
        "Working as a Full Stack Developer at Fleye, a digital product studio specialized in community-driven applications. The role spans the entire software delivery lifecycle: architecting and building cross-platform mobile apps with React Native and Expo Router, developing NestJS backends following Domain-Driven Design and Clean Architecture, and managing cloud infrastructure with AWS CDK. Operating within a Turborepo monorepo, with multi-environment deployments (dev / staging / production) on a serverless AWS stack. Project work includes substantial contributions to both Capela and IELB+, as well as development of a translation system for INT6. Daily work includes trade-off analysis, code reviews, writing unit and integration tests with TDD practices, configuring CI/CD pipelines, and monitoring production health through Sentry and PostHog.",
      responsibilities: [
        "Developing cross-platform mobile applications with React Native, Expo, and Expo Router",
        "Building and maintaining NestJS backend services following DDD and Clean Architecture principles",
        "Managing AWS infrastructure as code with AWS CDK — Lambda, Cognito, S3, SNS, SQS, and EventBridge",
        "Architecting and evolving a Turborepo monorepo with clear package boundaries and shared tooling",
        "Implementing MongoDB data layers using Mongoose ODM and the Repository Pattern",
        "Writing unit, integration, and E2E tests (Jest, Pactum) and applying TDD concepts",
        "Configuring and maintaining CI/CD pipelines with Docker-based test isolation and multi-environment deployments",
        "Conducting trade-off analysis and driving architecture and design pattern decisions",
        "Performing code reviews and enforcing code quality standards (ESLint, Prettier, strict TypeScript)",
        "Integrating observability tooling (Sentry, PostHog) for error tracking and product analytics",
        "Implementing i18n and accessibility features for mobile applications",
        "Building custom administrative interfaces for dynamic, no-code content management",
      ],
      achievements: [
        "Contributed to the development and release of Capela, a liturgy and spiritual-life app serving 350K+ users",
        "Contributed extensively to the development of IELB+, a streaming platform centralizing music, books, and audio for the Lutheran community",
        "Developed a translation system for INT6 through Fleye",
        "Supported production systems through millions of document updates",
        "Reduced mobile-app crash errors in Capela by 56%",
        "Using Xcode's profiling tools, reduced Capela hitches by 60%, hangs by 64%, and total interruption time by 58%, eliminating all hitches associated with high device GPU usage",
        "Improved Capela's smoothness, responsiveness, and stability, reducing small stutters and perceived lag, especially during scrolling on iOS",
        "Contributed to construction and development of new features for the Capela app, including Liturgy, meditations, novena, life plan, and many other modules",
        "Implemented a no-code administrative framework allowing clients to manage app content independently",
        "Architected a scalable monorepo with DDD/Clean Architecture that supports multiple products sharing backend logic and mobile UI components",
        "Established a full observability stack (Sentry + PostHog) enabling real-time error tracking and funnel analytics across platforms",
        "Built and standardized CI/CD pipelines with Docker-based test isolation across dev, staging, and production environments",
        "Improved serverless architecture to handle high-concurrency usage events without cold-start bottlenecks",
      ],
      links: [
        { label: "Fleye", url: "https://fleye.com.br/" },
        { label: "INT6", url: "https://int6tech.com.br/en/" },
        { label: "Case: IELB+", url: "https://fleye.com.br/our-stories/ielb" },
        {
          label: "Case: Capela",
          url: "https://fleye.com.br/our-stories/capela",
        },
      ],
    },
  },
  {
    id: 1,
    section: "training",
    year: "Jul 2024 - Aug 2024",
    title: "Santander Coders — Coding Tank",
    company: "Ada Tech / Santander",
    description:
      "Selected for the Santander Coders Back-End professionalization program, covering Java, OOP, Design Patterns, Networking, and Git.",
    type: "achievement",
    technologies: ["Java", "OOP", "Design Patterns", "Git", "Networking"],
    details: {
      fullDescription:
        "Selected to participate in the Santander Coders program in partnership with Ada Tech, an intensive back-end professionalization bootcamp. The program covered modern back-end development practices, with a focus on Java ecosystem, software architecture, and collaborative development workflows.",
      responsibilities: [
        "Intensive back-end development training with Java",
        "Object-Oriented Programming and Design Patterns",
        "Networking fundamentals and distributed systems concepts",
        "Git versioning and collaborative development workflows",
        "Building back-end projects applying learned concepts",
      ],
      achievements: [
        "Successfully completed the intensive Santander Coders Back-End track",
        "Strengthened back-end development skills with Java and OOP",
        "Applied design patterns to real-world project exercises",
        "Expanded knowledge of networking and systems architecture",
      ],
    },
  },
  {
    id: UFMS_EVENT_ID,
    section: "education",
    year: "Jan 2022 – Aug 2026",
    title: "Computer Science",
    company: "Federal University of Mato Grosso do Sul",
    description:
      "I graduated from FACOM/UFMS in August 2026. During my degree, I worked with the Algorithmic Experimentation Laboratory (LEXA) and studied data structures, operating systems and computer networks.",
    type: "education",
    location: "Campo Grande, MS, Brazil",
    technologies: ["C", "SCIP", "Graphs", "Combinatorial Optimization"],
  },
  {
    id: BRBYTE_EVENT_ID,
    section: "professional",
    year: "Dec 2021 – Aug 2022",
    title: "Junior Software Developer",
    company: "BrByte",
    description:
      "I built REST APIs for Controllr, an ISP management platform with a backend written entirely in C. I also worked on network monitoring and the web and mobile apps.",
    type: "work",
    technologies: [
      ...BRBYTE_CORE_TECHNOLOGIES,
      "Data Structures",
      "JavaScript",
      "SSH",
      "Bash",
      "NAS",
      "ONU",
      "OLT",
      "Docker",
      "Git/GitHub",
    ],
    location: "Remote · Campo Grande",
    details: {
      fullDescription:
        "I helped make architectural decisions about how the web, Android and iOS apps would connect to the C backend. I also worked with the team to support the providers’ servers and networks.",
      responsibilities: [
        "Built and maintained REST APIs in C that queried PostgreSQL.",
        "Implemented data structures in C to process network data.",
        "Built web interfaces with React and TypeScript and features for Android and iOS with React Native.",
        "Managed Linux servers with SSH and Bash and helped provision and troubleshoot NAS and OLT equipment.",
      ],
      achievements: [
        "Connected monitoring data pipelines to the real-time dashboards used by the providers’ teams.",
        "Made PostgreSQL data available to Controllr’s applications through the platform’s APIs.",
      ],
      links: [
        { label: "Controllr", url: "https://controllr.brbyte.com/" },
        { label: "BrByte", url: "https://software.brbyte.com/" },
      ],
    },
  },
  {
    id: AZON_EVENT_ID,
    section: "professional",
    year: "Jan 2020 – Apr 2021",
    title: "Web Developer",
    company: "Azon",
    description:
      "I built business websites in WordPress for local clients. For more complex applications, including internal tools, I used React for the frontend and Node.js for the backend.",
    type: "work",
    technologies: [...AZON_CORE_TECHNOLOGIES, "HTML/CSS", "JavaScript", "cPanel"],
    location: "Primavera do Leste, Brazil",
    details: {
      fullDescription:
        "At Azon, I worked directly with clients to define the scope of each project. Alongside development, I planned deliveries and handled hosting and maintenance after launch.",
      responsibilities: [
        "Planned navigation and created prototypes in Figma before building business websites in WordPress.",
        "For more complex applications, I built the frontend in React and the backend in Node.js.",
        "Used Firebase’s NoSQL database to synchronize data in real time.",
        "Set up and managed hosting with cPanel and Firebase.",
      ],
      achievements: [
        "Delivered more than 10 websites and projects for local businesses, from gathering requirements to launch.",
        "Built and maintained internal tools tailored to the way each client’s team worked.",
      ],
    },
  },
  // {
  //   id: 8,
  //   year: "2021",
  //   title: "Admin Panel",
  //   company: "Personal Project",
  //   description:
  //     "Firebase-powered React admin panel with offline-first architecture and real-time data synchronization.",
  //   type: "project",
  //   technologies: ["React", "TypeScript", "Firebase", "Material UI"],
  //   details: {
  //     fullDescription:
  //       "Developed a React-based admin panel featuring offline-first data handling and real-time synchronization powered by Firebase Cloud Firestore. The panel provides CRUD operations, real-time monitoring, and cloud storage integration, designed with Material UI for a professional and responsive interface.",
  //     responsibilities: [
  //       "Building the front-end with React, TypeScript, and Material UI",
  //       "Implementing offline-first architecture with Firebase Cloud Firestore",
  //       "Real-time data synchronization and monitoring features",
  //       "CRUD operations and API integration",
  //       "Cloud Storage integration for file management",
  //     ],
  //     achievements: [
  //       "Implemented a robust offline-first architecture with seamless sync",
  //       "Built real-time monitoring dashboards using Cloud Firestore",
  //       "Delivered a clean, responsive admin interface with Material UI",
  //       "Gained expertise in Firebase ecosystem and cloud application development",
  //     ],
  //     links: [
  //       {
  //         label: "Live Demo",
  //         url: "https://azonfunction.firebaseapp.com/Login#/",
  //         linkType: "external",
  //       },
  //       {
  //         label: "GitHub",
  //         url: "https://github.com/DeividReinkeSchiitz/AdminPanel",
  //         linkType: "external",
  //       },
  //     ],
  //   },
  // },
  // {
  //   id: 9,
  //   year: "2022",
  //   title: "C/C++ Virtual Machine",
  //   company: "Academic Project",
  //   description:
  //     "Unix-like virtual machine system built in C with custom data structures, bash scripts, static/dynamic libraries, and full documentation.",
  //   type: "project",
  //   technologies: ["C"],
  //   details: {
  //     fullDescription:
  //       "Developed a comprehensive Unix-like virtual machine system entirely in C as an academic project. The project showcases systems programming skills with a well-organized codebase including logs, documentation, bash scripts, binaries, testers, static and dynamic libraries, makefiles, and custom data structures.",
  //     responsibilities: [
  //       "Designing and implementing a virtual machine architecture in C",
  //       "Building custom data structures for efficient VM operations",
  //       "Writing bash scripts for build automation and testing",
  //       "Creating static and dynamic libraries for modular code organization",
  //       "Comprehensive documentation and logging systems",
  //       "Managing the project with Git and GitLab CI/CD",
  //     ],
  //     achievements: [
  //       "Built a fully functional Unix-like VM system from scratch in C",
  //       "Implemented custom data structures optimized for VM operations",
  //       "Created a professional project structure with makefiles, testers, and libraries",
  //       "Demonstrated deep understanding of systems programming and low-level concepts",
  //     ],
  //     links: [
  //       {
  //         label: "GitHub",
  //         url: "https://github.com/DeividReinkeSchiitz/vm",
  //         linkType: "external",
  //       },
  //     ],
  //   },
  // },
  {
    id: IFMT_ENGINEERING_EVENT_ID,
    section: "education",
    year: "2021",
    title: "Control and Automation Engineering",
    company: "Federal Institute of Mato Grosso (IFMT)",
    description:
      "After one year, I left the program to pursue a Computer Science degree at UFMS.",
    type: "education",
    location: "Primavera do Leste, MT, Brazil",
    technologies: ["PID control", "MATLAB", "Arduino Uno", "Kalman filter"],
  },
  {
    id: IFMT_TECHNICIAN_EVENT_ID,
    section: "education",
    year: "2018 – 2020",
    title: "Electromechanics Technician",
    company: "Federal Institute of Mato Grosso (IFMT)",
    description:
      "I completed my technical training alongside high school at IFMT’s Primavera do Leste campus. Technical drawing classes and hands-on work with mechanical and electrical systems prepared me to build projects with sensors, motors and microcontrollers.",
    type: "education",
    location: "Primavera do Leste, MT, Brazil",
    technologies: ["C++", "Arduino", "Electronics", "Automation"],
  },
  {
    id: 11,
    section: "training",
    year: "2018 - 2021",
    title: "Advanced English Course",
    company: "Influx Language School",
    description:
      "Completed an advanced English course, reaching C1 proficiency level. Strengthened communication skills for international collaboration.",
    type: "education",
    location: "Brazil",
    details: {
      fullDescription:
        "Attended and completed an intensive Advanced English course at Influx Language School, achieving C1 (Advanced) proficiency. The program covered all language skills including speaking, writing, reading, and listening, preparing for professional and academic communication in English.",
      responsibilities: [
        "Intensive study of English grammar, vocabulary, and pronunciation",
        "Developing professional writing and communication skills",
        "Practicing conversational English for real-world scenarios",
        "Preparing for technical and professional communication in English",
      ],
      achievements: [
        "Achieved C1 (Advanced) English proficiency level",
        "Built confidence in professional English communication",
        "Enabled participation in international tech communities and projects",
      ],
    },
  },
];
