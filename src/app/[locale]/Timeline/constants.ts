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

export const timelineData: TimelineEvent[] = [
  {
    id: FLEYE_EVENT_ID,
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
    id: 2,
    year: "Jan 2022 - Aug 2026",
    title: "Computer Science",
    company: "Federal University of Mato Grosso do Sul (UFMS)",
    description:
      "Bachelor's degree in Computer Science at FACOM. Deepened knowledge in algorithms, data structures, software engineering, and distributed systems. Conducted undergraduate research on resource-constrained shortest paths using multiphase dynamic programming, with an abstract published at SBPO 2026 and in-person poster presentations at SBPO 2026 and Integra UFMS 2026. Research and institutional affiliation ended in August 2026.",
    type: "education",
    location: "Campo Grande, Brazil",
    details: {
      fullDescription:
        "Completed a Bachelor's degree in Computer Science at FACOM — UFMS, one of the leading public universities in Brazil. The program provided a rigorous foundation in theoretical and applied computer science, covering areas from algorithms and data structures to systems programming, networking, and software architecture. Studied resource-constrained shortest paths. Proposed and analyzed strategies for prioritizing partial paths and dominance criteria for pruning states in multiphase dynamic programming, under the supervision of Edna Ayako Hoshino. The research concluded in August 2026 with Fundect support (TO 1702/2025). Abstract published at SBPO 2026 and posters presented in person at SBPO 2026 and Integra UFMS 2026. Institutional affiliation with UFMS ended in August 2026.",
      responsibilities: [
        "Core coursework in algorithms, data structures, operating systems, and computer networks",
        "Software engineering projects applying design patterns and agile methodologies",
        "Systems programming with C/C++ including virtual machines and low-level development",
        "Database design and management with PostgreSQL and Oracle",
        "Collaborative projects involving full-stack web and mobile development",
      ],
      achievements: [
        "Ranked 1st in the UFMS entrance examination and participated in LEXA (Algorithmic Experimentation Laboratory)",
        "Built a Unix-like virtual machine system in C with full documentation and testing",
        "Developed multiple full-stack applications as part of coursework and personal projects",
        "Gained hands-on experience with cloud platforms, DevOps practices, and Linux servers",
        "Applied theoretical knowledge to real-world SaaS and embedded system projects",
        "Published an undergraduate research abstract on resource-constrained shortest paths at SBPO 2026 and presented posters in person at SBPO 2026 and Integra UFMS 2026",
      ],
      links: [
        { label: "UFMS", url: "https://www.ufms.br/" },
        {
          label: "LEXA: Algorithmic Experimentation Laboratory",
          url: "https://www.facom.ufms.br/laboratorios/",
        },
        {
          label: "SBPO 2026: Research Abstract",
          url: "https://proceedings.science/sbpo-2026/papers/heuristics-based-on-partitioning-the-space-of-solutions-to-the-least-path-proble?lang=en",
        },
        {
          label: "FACOM",
          url: "https://www.facom.ufms.br/",
        },
      ],
    },
  },
  {
    id: 13,
    year: "2025",
    title: "Matheuristics for Course Assignment",
    company: "Federal University of Mato Grosso do Sul (UFMS)",
    description:
      "Conducted research with fellow student Jhonathan Duarte Barreto under the supervision of Edna Ayako Hoshino. An abstract was published in the Integra UFMS 2025 proceedings, page 829, and presented in person as a poster.",
    type: "project",
    technologies: ["Combinatorial Optimization", "Integer Programming", "LNS"],
    location: "Campo Grande, Brazil",
    details: {
      fullDescription:
        "Research on a Large Neighborhood Search matheuristic integrated with an integer-programming solver for course assignment, conducted in 2025 with Jhonathan Duarte Barreto under the supervision of Edna Ayako Hoshino. The published abstract reports computational evaluation and discusses the limitations of reducing the search tree when subproblem overhead offsets time gains.",
      achievements: [
        "Coauthored 'Matheurísticas para o problema da alocação de disciplinas' with Jhonathan Duarte Barreto",
        "Published in Integra UFMS: anais 2025, page 829, ISSN 2675-5904",
        "Presented the work in person as a poster at Integra UFMS 2025",
      ],
      links: [
        {
          label: "Integra UFMS 2025: Published Abstract, p. 829",
          url: "https://integra.ufms.br/files/2025/12/Anais-do-Integra-2025.pdf#page=829",
        },
      ],
    },
  },
  {
    id: 4,
    year: "2022 - 2026",
    title: "Undergraduate Thesis",
    company: "Federal University of Mato Grosso do Sul (UFMS)",
    description:
      "Implemented a Large Neighborhood Search matheuristic in C, integrated with SCIP and integer programming, to assign courses to faculty. The solution is used by FACOM/UFMS. Evaluated exact and heuristic methods on synthetic and real instances.",
    type: "achievement",
    location: "Campo Grande, Brazil",
    details: {
      fullDescription:
        "Developed an undergraduate thesis at UFMS in combinatorial optimization applied to course assignment. Designed and implemented a Large Neighborhood Search (LNS) matheuristic in C for assigning courses to faculty, integrating SCIP and integer programming. The solution is used by FACOM/UFMS. Evaluated the exact method, GRASP (Greedy Randomized Adaptive Search Procedure), LNS, and the GRASP|LNS hybrid on synthetic and real instances.",
      responsibilities: [
        "Designing and implementing a Large Neighborhood Search (LNS) matheuristic for assigning courses to faculty",
        "Developing destroy-and-repair operators tailored to the Course Discipline Allocation Problem",
        "Integrating exact solving within the LNS framework to improve solution quality",
        "Comparing the exact method, GRASP, LNS, and GRASP|LNS on synthetic and real course-assignment instances",
      ],
      achievements: [
        "Implemented an LNS matheuristic in C with SCIP and integer-programming subproblems; the solution is used by FACOM/UFMS",
        "Applied combinatorial optimization techniques to a real-world course-assignment problem",
        "Gained deep expertise in metaheuristics, mathematical programming, and algorithm design",
      ],
    },
  },
  {
    id: 3,
    year: "Dec 2021 - Aug 2022",
    title: "Junior Software Developer",
    company: "Brbyte",
    description:
      "Full-stack development for a SaaS platform across web, Android, iOS, and backend services. Managed Linux servers and network infrastructure (NAS, OLT).",
    type: "work",
    technologies: [
      "TypeScript",
      "JavaScript",
      "C",
      "PostgreSQL",
      "React",
      "React Native",
      "Linux Server",
      "Data Structures",
      "SSH",
      "Bash",
      "ONU",
      "OLT",
      "Docker",
      "Git/GitHub",
    ],
    location: "Remote / Campo Grande, Brazil",
    details: {
      fullDescription:
        "Worked as a Software Developer at Brbyte, a company specializing in ISP management solutions. Contributed to full-stack development of their SaaS platform, building web and mobile applications, developing backend services, and supporting network infrastructure including NAS and OLT systems. Gained deep experience with systems programming, data structures, and Linux server administration.",
      responsibilities: [
        "Full-stack development of SaaS web applications with React and TypeScript",
        "Building and maintaining mobile applications with React Native",
        "Backend development with Node.js and PostgreSQL",
        "Systems-level programming in C for performance-critical components",
        "Linux server administration and network support (NAS, OLT)",
        "Building and maintaining REST APIs, data pipelines, and real-time dashboards",
        "Implementing data structures for efficient data handling",
      ],
      achievements: [
        "Contributed to the full-stack architecture of the company's SaaS platform, connecting web, Android, iOS, and backend capabilities",
        "Built and maintained REST APIs, data pipelines, and real-time dashboards used in ISP management workflows",
        "Handled Linux server administration and network infrastructure support across NAS and OLT environments",
        "Strengthened systems programming skills with C and Linux environments",
      ],
      links: [{ label: "Brbyte", url: "https://software.brbyte.com/" }],
    },
  },
  {
    id: 5,
    year: "Jan 2020 - Apr 2021",
    title: "Web Developer",
    company: "Azon",
    description:
      "Full-stack web development, project planning, and hosting management for local businesses. Built and delivered more than 10 websites and projects with React, Node.js, WordPress, and Firebase.",
    type: "work",
    technologies: [
      "HTML/CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "WordPress",
      "cPanel",
      "Firebase",
      "Figma",
    ],
    location: "Primavera do Leste, Brazil",
    details: {
      fullDescription:
        "First professional role as a Web Developer at Azon. Took on end-to-end responsibility for project planning, full-stack development, and hosting management. Built web applications using modern JavaScript technologies, managed WordPress sites, and handled server infrastructure through cPanel and Firebase.",
      responsibilities: [
        "Full-stack web development using HTML, CSS, JavaScript/TypeScript",
        "Building interactive web applications with React and Node.js",
        "Managing hosting infrastructure with cPanel and Firebase",
        "UI/UX design and prototyping with Figma",
        "WordPress development and site management",
        "Project planning and execution from concept to delivery",
      ],
      achievements: [
        "Delivered more than 10 websites and projects from planning to production for local-business clients",
        "Owned client delivery end to end, from requirements and interface planning through hosting configuration and launch",
        "Built and managed full hosting infrastructure for client applications",
        "Gained hands-on experience with Firebase for real-time NoSQL databases",
        "Developed strong project management and client communication skills",
      ],
    },
  },
  // {
  //   id: 6,
  //   year: "2020",
  //   title: "Pill Dispenser",
  //   company: "Personal Project",
  //   description:
  //     "Automatic remote pill dispenser with real-time Firebase server, designed to integrate with ESP32/Arduino hardware for medication management.",
  //   type: "project",
  //   technologies: ["Node.js", "Firebase", "React Native", "TypeScript"],
  //   details: {
  //     fullDescription:
  //       "Designed and built a server-side system for an automatic remote pill dispenser. The project uses a real-time Firebase server to manage medication schedules and aims to integrate with hardware dispensers using ESP32, Arduino, or ARM processors. Includes a mobile companion app for remote monitoring and control.",
  //     responsibilities: [
  //       "Designing the server-side architecture with Node.js and Firebase",
  //       "Implementing real-time medication scheduling and notifications",
  //       "Building RESTful web services for hardware-server communication",
  //       "Developing a React Native mobile app for remote monitoring",
  //       "Applying MVC architecture and clean code principles",
  //       "Designing the user interface and experience in Figma",
  //     ],
  //     achievements: [
  //       "Built a fully functional real-time server for medication management",
  //       "Created a cross-platform mobile app for remote pill dispenser control",
  //       "Designed a scalable architecture supporting ESP32 and Arduino hardware",
  //       "Applied professional patterns: MVC, RESTful APIs, and Cloud Firestore",
  //     ],
  //     links: [
  //       {
  //         label: "GitHub",
  //         url: "https://github.com/DeividReinkeSchiitz/PillDispenser",
  //         linkType: "external",
  //       },
  //     ],
  //   },
  // },
  // {
  //   id: 7,
  //   year: "2020",
  //   title: "Qacademic",
  //   company: "Personal Project",
  //   description:
  //     "CRUD web scraping API in Node.js that pulls student grades and materials from IFMT's academic system, with a React Native mobile app.",
  //   type: "project",
  //   technologies: ["Node.js", "React Native", "TypeScript"],
  //   details: {
  //     fullDescription:
  //       "Built a complete system to web-scrape and serve student academic data from IFMT's academic portal (academico.ifmt.edu.br). The back-end is a Node.js server that performs web scraping and exposes a CRUD API, while the front-end is a React Native mobile application allowing students to easily view their grades and course materials.",
  //     responsibilities: [
  //       "Developing the web scraping engine with Node.js",
  //       "Building a RESTful CRUD API to serve scraped academic data",
  //       "Creating a React Native mobile app for data visualization",
  //       "Managing NoSQL data storage and hosting services",
  //       "Handling back-end operations and server deployment",
  //     ],
  //     achievements: [
  //       "Delivered a working tool used by fellow students at IFMT",
  //       "Implemented reliable web scraping of dynamic academic portal content",
  //       "Built a polished React Native mobile interface for student data",
  //       "Gained deep experience with back-end operations and web scraping techniques",
  //     ],
  //     links: [
  //       {
  //         label: "GitHub",
  //         url: "https://github.com/DeividReinkeSchiitz/Qacademic",
  //         linkType: "external",
  //       },
  //     ],
  //   },
  // },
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
    id: 12,
    year: "2021",
    title: "Control and Automation Engineering (Not Completed)",
    company: "Federal Institute of Mato Grosso (IFMT)",
    description:
      "Completed one year of undergraduate coursework at the Primavera do Leste campus. Discontinued the program to pursue Computer Science at UFMS. Ranked 2nd in the admission process based on high-school grades.",
    type: "education",
    location: "Primavera do Leste, Brazil",
    details: {
      fullDescription:
        "Studied Control and Automation Engineering at IFMT's Primavera do Leste campus in 2021. The program was not completed: enrollment was discontinued to pursue a Bachelor's degree in Computer Science at UFMS. Ranked 2nd in the admission process based on high-school grades.",
    },
  },
  {
    id: 10,
    year: "2018 - 2020",
    title: "Electromechanical Technician & High School",
    company: "Federal Institute of Mato Grosso (IFMT)",
    description:
      "Integrated high school and electromechanical technician course. Served as a teaching assistant for Robotics and Machine Elements and placed 2nd regionally (silver medal) in the practical category of the Brazilian Robotics Olympiad (OBR) in 2019. Also received two honorable mentions in the theoretical category.",
    type: "education",
    location: "Mato Grosso, Brazil",
    details: {
      fullDescription:
        "Completed an integrated high school and electromechanical technician program at the Federal Institute of Mato Grosso (IFMT). The program combined traditional high school education with hands-on technical training in electromechanics. Served as a teaching assistant for Robotics and Machine Elements during integrated high school. Placed 2nd regionally (silver medal) in the practical category of the Brazilian Robotics Olympiad (OBR) in 2019. Also received two honorable mentions in the theoretical category. Helped organize JENPEX in 2018 and 2019, teaching Basic Robotics in 2018 and LEGO Robotics for young people and adults in 2019.",
      responsibilities: [
        "Integrated high school curriculum with electromechanical specialization",
        "Hands-on training in mechanical and electrical systems",
        "Teaching assistant for Robotics and Machine Elements",
        "Laboratory practices in electromechanical systems",
        "Technical drawing and engineering fundamentals",
      ],
      achievements: [
        "Successfully completed the integrated technician program",
        "Served as a teaching assistant for Robotics and Machine Elements, assisting fellow students",
        "Built a strong foundation in engineering and technical problem-solving",
        "Coauthored the full paper 'Controlador de velocidade de drone multirrotor embarcado em uma plataforma de simulação em hardware' with Deniver Reinke Schutz and Altair de Araújo Franca, published in the CONEMI21 proceedings (event: 2021; publication: 2022)",
        "Developed discipline and work ethic through rigorous technical curriculum",
      ],
      links: [
        { label: "IFMT", url: "https://ifmt.edu.br/" },
        {
          label: "CONEMI21: Full Paper",
          url: "https://doi.org/10.29327/aconemi.401069",
        },
      ],
    },
  },
  {
    id: 11,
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
