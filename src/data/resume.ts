export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
}

export interface Project {
  name: string;
  period: string;
  description: string;
  details?: string[];
}

export interface Award {
  year: string;
  organization: string;
  title: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
  description: string;
}

export const resumeData = {
  personal: {
    name: "Jane Ann Elson",
    title: "UI Developer — AI-Driven Platforms",
    tagline: "I build intelligent interfaces for intelligent systems.",
    email: "janeannelson2002@gmail.com",
    phone: "+91 7550293600",
    location: "Chennai, India",
    nationality: "Indian",
    dob: "19/06/2002",
  },

  snapshot: {
    intro:
      "I'm a Frontend Engineer with over two years of experience building scalable web and cross-platform mobile applications. I specialize in engineering structured, high-performance UI systems for AI-driven products.",
    middle:
      "I've contributed to enterprise AI platforms, workflow automation systems, and mobile applications where performance, usability, and scalability aren't optional.",
    philosophy:
      "I also integrate AI into my development process — using it to strengthen code quality, test coverage, and iteration speed. Not as a shortcut, but as an accelerator for better engineering decisions.",
  },

  about: {
    background:
      "I started in deep learning research, building a CNN-based cyclone intensity estimation system using satellite imagery — a project that was funded and recognized at the state level. That experience shaped how I think: structured experimentation, measurable results, and translating technical complexity into usable tools.",
    current: "Today, I apply that same discipline to front-end engineering.",
    work: "At Intellect Design Arena, I work on AI-powered products where interfaces aren't static — they orchestrate agents, workflows, and real-time interactions. I design UI systems that support scale, performance, and clarity. I care about how things render, how they respond under load, and how maintainable they remain six months later.",
    approach:
      'I\'m not interested in just "making it work." I build with intent — performance-aware, component-driven, and future-ready.',
  },

  experience: [
    {
      company: "Intellect Design Arena",
      role: "Frontend Developer",
      period: "June, 2023 - March, 2026",
      location: "Chennai, India",
      description: [
        "Design and develop scalable UI systems across AI-driven enterprise products",
        "Translate business requirements into structured, reusable UI architecture",
        "Improve performance in data-heavy applications",
        "Use AI-assisted tooling to increase code quality and reduce turnaround time",
      ],
    },
  ] as Experience[],

  projects: [
    {
      name: "Cyclone Intensity Estimation",
      period: "01/2023 – 04/2023",
      description:
        "As part of my final year Bachelor's degree in Information Technology, I developed a deep Convolutional Neural Network (CNN) model for Tropical Cyclone intensity estimation using half-hourly INSAT-3D Infrared (IR) satellite imagery. The core objective of the project was to design and implement a deep CNN architecture capable of learning spatial and structural patterns from IR satellite images to estimate cyclone intensity levels. The dataset consisted of INSAT-3D IR observations, sourced from government-approved meteorological agencies which provide high temporal resolution satellite imagery at 30-minute intervals. Data preprocessing included image resizing, normalization, augmentation techniques (such as rotation and flipping), and noise handling to improve generalization capability. Model performance was evaluated using standard regression metrics such as Mean Absolute Error (MAE) and Root Mean Square Error (RMSE). Beyond model development, I designed and implemented a user-friendly, interactive web application to integrate the CNN model into a real-time prediction system. The dashboard directly procures updated satellite imagery, processes it through the trained CNN model, and displays predicted cyclone intensity levels. The application enables visualization of satellite images, model outputs, and relevant cyclone metrics in an intuitive and accessible format. This project was recognized for its technical merit and societal relevance, and I was awarded grant funding by the Tamil Nadu State Council to support its development and research implementation. Future enhancements include improving predictive performance through ensemble modeling, incorporating additional meteorological parameters such as sea surface temperature and wind field data, and expanding the system to support multi-satellite integration for broader coverage and higher reliability.",
    },
    {
      name: "Magic Submission (AI Workflow Automation)",
      period: "06/2023 – 05/2025",
      description:
        "During my employment at Intellect Design Arena as a Frontend Engineer, I began my career as a Vue.js and TypeScript developer on the Magic Submission product. Magic Submission is an AI-based submission ingestion, extraction, enrichment, triage, and routing system designed for commercial and specialty insurance. It automates handling submissions, ensuring efficient document classification and data extraction through AI and third-party integrations. I was responsible for engineering core frontend modules using Vue.js and TypeScript, translating complex insurance workflows into scalable, component-driven UI systems designed for performance and long-term maintainability.",
      details: [
        "Architected and implemented data-intensive interfaces handling large insurance submission datasets.",
        "Optimized grid-heavy workflows using AG Grid and Lodash, improving rendering performance and user interaction across high-volume screens.",
        "Built reusable, extensible components using Vuetify, standardizing UI patterns while adapting them for enterprise-grade requirements.",
        "Designed and maintained shared components in an internal UI library powered by Storybook, improving design consistency and accelerating feature development across teams.",
        "Recognized with a Spot Award for delivering high-impact UI enhancements on a key feature, ensuring defect-free deployment.",
      ],
    },
    {
      name: "Enterprise GPT (Mobile AI Platform)",
      period: "05/2025 – 08/2025",
      description:
        "Secondly, at Intellect, I worked on a mobile application similar to ChatGPT called EnterpriseGPT — an enterprise-grade AI assistant that integrates large language models with internal business data, workflows, and policy controls to augment employee productivity securely. I engineered a cross-platform mobile application using Ionic Framework and Vue 3, architecting scalable conversational interfaces optimized for streaming AI responses, dynamic content rendering, and high-volume message threads. The focus was not just on UI delivery, but on building a resilient conversational system capable of handling evolving AI-driven workflows. I led authentication and authorization integration using Keycloak, implementing secure login and onboarding flows, robust access and refresh token lifecycle management, and role-based access control aligned with enterprise security standards. I ensured session reliability and seamless authentication behavior across environments and devices. Additionally, I worked on conversation state management, performance optimization, and usability refinement to maintain smooth rendering of long-context AI interactions. The application was continuously enhanced while maintaining production stability, ensuring scalable frontend architecture and consistent mobile deployment across platforms.",
    },
    {
      name: "Purple Fabric (AI Agent Platform)",
      period: "08/2025 – 03/2026",
      description:
        "Thirdly, at Intellect, I contributed to the frontend development of a modular AI platform called Purple Fabric — an enterprise-grade Open Business Impact AI system designed to enable secure, decision-grade intelligence through intelligent agent-based workflows. I developed and enhanced multiple feature modules using Vue 3 and React, building dynamic interfaces capable of handling configurable workflows, complex state transitions, and high-interaction user environments. The focus was on engineering frontend systems that could adapt to evolving AI-driven product requirements rather than building static UI layers. I worked across interconnected modules to maintain architectural consistency, enforce reusable component patterns, and ensure scalable frontend structure. This included designing modular UI abstractions that supported workflow orchestration, agent configuration, and cross-module state synchronization without compromising maintainability or performance. The work required balancing flexibility and control — enabling dynamic workflow composition while preserving predictable system behavior within an enterprise context.",
    },
  ] as Project[],

  skillCategories: [
    {
      category: "Core Technologies",
      skills: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
      description:
        "Modern web standards, semantic markup, responsive styling, type-safe development",
    },
    {
      category: "Frameworks & Libraries",
      skills: [
        "Vue",
        "React",
        "Angular",
        "State management (Pinia, Vuex)",
        "UI libraries (Vuetify, Material UI)",
        "AG Grid",
        "Lodash",
      ],
      description:
        "Component-driven architecture, reactive state management, enterprise UI systems, data grid solutions",
    },
    {
      category: "Mobile & Cross-Platform",
      skills: ["Ionic Framework"],
      description: "Cross-platform mobile apps, responsive design patterns",
    },
    {
      category: "Browser APIs",
      skills: [
        "DOM API",
        "Fetch API",
        "Web Storage (localStorage, sessionStorage)",
        "Service Workers",
        "WebSockets",
        "Canvas",
        "Intersection Observer",
      ],
      description:
        "Native browser capabilities, progressive web apps, real-time communication, performance optimization",
    },
    {
      category: "Backend & Full-Stack Foundations",
      skills: ["Python", "Java", "Spring Boot", "SQL", "MongoDB"],
      description:
        "API integration, structured data handling, system interoperability",
    },
    {
      category: "Engineering Practices",
      skills: [
        "Agile Development",
        "Jira",
        "Postman",
        "Jenkins",
        "Git",
        "Confluence",
      ],
      description: "Clean code standards, structured testing, CI/CD awareness",
    },
    {
      category: "Build & Tooling",
      skills: [
        "Vite",
        "Webpack",
        "ESLint",
        "Prettier",
        "npm",
        "CI/CD",
        "Environment configs",
      ],
      description:
        "Modern build systems, code quality tools, package management, deployment pipelines",
    },
    {
      category: "Performance",
      skills: [
        "Code splitting",
        "Lazy loading",
        "Caching",
        "Core Web Vitals",
        "DevTools profiling",
      ],
      description:
        "Performance optimization, bundle size reduction, runtime efficiency, user experience metrics",
    },
    {
      category: "Testing",
      skills: [
        "Unit testing (Vitest, Jest)",
        "Component testing",
        "Mocking",
        "Integration testing",
      ],
      description:
        "Test-driven development, component isolation, quality assurance",
    },
    {
      category: "Networking & Web Fundamentals",
      skills: [
        "HTTP/HTTPS",
        "GraphQL",
        "WebSockets",
        "Caching strategies",
        "REST APIs",
        "Axios",
      ],
      description:
        "Protocol understanding, API design, real-time communication, content delivery optimization",
    },
    {
      category: "Security",
      skills: [
        "CORS",
        "Content Security Policy",
        "Authentication flows (JWT, OAuth)",
      ],
      description:
        "Web security best practices, vulnerability prevention, secure authentication",
    },
    {
      category: "UX Engineering",
      skills: [
        "Responsive design",
        "Animations",
        "Micro-interactions",
        "Loading states",
        "Error states",
      ],
      description:
        "User experience optimization, visual feedback, interaction design",
    },
    {
      category: "DevOps Awareness",
      skills: ["Deployment pipelines", "Monitoring & logging"],
      description: "Containerization, CI/CD workflows, production readiness",
    },
    {
      category: "AI & Research Exposure",
      skills: ["Amazon AI", "Cursor (AI-driven development)"],
      description: "AI integration into UI systems",
    },
  ] as SkillCategory[],

  awards: [
    {
      year: "2024",
      organization: "Intellect Design Arena",
      title: "Spot Award",
      description:
        "Recognized for leading reclassification UI enhancements and delivering defect-free improvements in Magic Submission.",
    },
    {
      year: "2023",
      organization: "Tamil Nadu State Council",
      title: "State-Funded Research Grant",
      description:
        "Cyclone intensity estimation project funded and recognized at state level.",
    },
    {
      year: "2022",
      organization: "Ministry of Education, Government of India",
      title: "National-Level Hackathon Finalist",
      description:
        "Smart India Hackathon — Competed at national scale with solution-focused engineering.",
    },
    {
      year: "2022",
      organization: "Jaypee Institute of Information Technology",
      title: "Runner in Hackin' Summer 2022",
      description:
        "Developed speech recognition prototype for physically impaired people.",
    },
  ] as Award[],

  aiWorkflow: {
    intro:
      "AI isn't just a product I work on — it's part of my development workflow.",
    uses: [
      "Refactor and optimize TypeScript logic",
      "Generate structured unit test scenarios",
      "Validate edge cases faster",
      "Improve documentation clarity",
      "Accelerate iteration without compromising code quality",
    ],
    philosophy:
      "I treat AI as a force multiplier — not a shortcut. It helps me think faster, test deeper, and ship cleaner systems.",
  },
};
