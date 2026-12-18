export type TrackLevel =
  | "Beginner"
  | "Intermediate"
  | "Advanced"
  | "Beginner to Intermediate"
  | "Beginner to Advanced";

export type CourseAccessType =
  | "Free for Eligible MYRA Students"
  | "Paid Program"
  | "Foundation Free / Advanced Paid";

export interface SyllabusModule {
  moduleNumber: number;
  title: string;
  topics: string[];
  labExercise: string;
}

export interface TechProgramCategory {
  trackNumber: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  whoShouldLearn: string[];
  prerequisites: string[];
  level: TrackLevel;
  accessType: CourseAccessType;
  isFreeFilterable: boolean;
  isPaidFilterable: boolean;
  duration: string;
  trainingMode: string;
  feeStatus: string;
  image: string;
  imageAlt: string;
  tools: string[];
  careerOpportunities: string[];
  learningOutcomes: string[];
  practicalExercises: string[];
  projects: string[];
  modules: SyllabusModule[];
}

export interface CareerLaunchpadItem {
  title: string;
  description: string;
}

export interface TechVerseBenefit {
  title: string;
  description: string;
}

export interface PlatformModule {
  id: string;
  title: string;
  description: string;
  status: "Planned";
}

export const TECHVERSE_BRAND = {
  name: "MYRA TechVerse",
  tagline: "Learn Today's Technologies. Build Tomorrow's Career.",
  supportingStatement:
    "Empowering students with industry-relevant technology skills, practical learning and career-focused training.",
  heroHeading: "Build Skills That Shape Your Future.",
  heroDescription:
    "Explore emerging technologies, develop practical skills and prepare yourself for the opportunities of tomorrow with MYRA TechVerse.",
  heroImage: "/images/hero-myra-seminar.jpg",
  heroImageAlt:
    "Students participating in a technology learning and career readiness session",
} as const;

export const TECH_PROGRAMS: TechProgramCategory[] = [
  {
    trackNumber: "01",
    slug: "artificial-intelligence-generative-ai",
    title: "Artificial Intelligence & Generative AI",
    category: "AI & Generative AI",
    shortDescription:
      "Master AI fundamentals, Python, Generative AI, LLMs, Retrieval-Augmented Generation (RAG), AI Agents, and FastAPI deployment.",
    overview:
      "A comprehensive 2026-ready track taking learners from AI and Python foundations through Large Language Models, RAG pipelines, autonomous AI agents, and production AI application development.",
    whoShouldLearn: [
      "Engineering and science students aiming for AI/ML roles",
      "Software developers transitioning into Generative AI",
      "Analysts and builders creating LLM-powered applications",
    ],
    prerequisites: [
      "Basic computer literacy and logical thinking",
      "No prior AI experience required; Python is taught from scratch",
    ],
    level: "Beginner to Advanced",
    accessType: "Foundation Free / Advanced Paid",
    isFreeFilterable: true,
    isPaidFilterable: true,
    duration: "Schedule announced per batch",
    trainingMode: "Online / Offline / Campus (subject to batch confirmation)",
    feeStatus: "Foundation modules eligible for MYRA students; enquire for advanced batch fees",
    image: "/images/services-guidance.jpg",
    imageAlt: "Artificial Intelligence and Generative AI learning workspace",
    tools: ["Python", "NumPy", "Pandas", "OpenAI / Gemini APIs", "Vector Databases", "FastAPI"],
    careerOpportunities: [
      "AI Engineer",
      "Generative AI Developer",
      "Prompt Engineer",
      "LLM Application Developer",
    ],
    learningOutcomes: [
      "Build a solid foundation in AI, Machine Learning, and Deep Learning concepts.",
      "Write clean Python code using OOP, exception handling, NumPy, and Pandas.",
      "Design zero-shot, few-shot, and system prompts for multimodal AI.",
      "Implement Retrieval-Augmented Generation (RAG) pipelines with vector databases.",
      "Build tool-calling AI agents and deploy them with FastAPI and authentication.",
    ],
    practicalExercises: [
      "Python data structures and NumPy/Pandas data manipulation labs",
      "Prompt engineering and system prompt evaluation exercises",
      "Document chunking, embeddings, and semantic search pipeline lab",
      "FastAPI backend with AI API and database integration",
    ],
    projects: [
      "AI Chatbot",
      "AI College Admission Assistant",
      "PDF Question Answering System",
      "AI Student Support Agent",
    ],
    modules: [
      {
        moduleNumber: 1,
        title: "AI Fundamentals",
        topics: [
          "Introduction to Artificial Intelligence",
          "AI vs Machine Learning vs Deep Learning",
          "Types of AI",
          "AI applications",
          "Responsible AI and ethics",
        ],
        labExercise: "Classify real-world AI use cases and evaluate ethical considerations.",
      },
      {
        moduleNumber: 2,
        title: "Python Programming",
        topics: [
          "Python installation and environment",
          "Variables and data types",
          "Operators and control statements",
          "Functions",
          "Lists, tuples, dictionaries and sets",
          "Object-oriented programming",
          "Exception handling",
          "NumPy and Pandas",
        ],
        labExercise: "Build a Python CLI utility using OOP, exception handling, and Pandas.",
      },
      {
        moduleNumber: 3,
        title: "Generative AI",
        topics: [
          "Introduction to Generative AI",
          "How LLMs work",
          "Tokens and context windows",
          "Prompt engineering",
          "Zero-shot and few-shot prompting",
          "System prompts",
          "Multimodal AI",
          "Text, image, audio and video generation",
        ],
        labExercise: "Design structured system prompts and test zero-shot vs few-shot outputs.",
      },
      {
        moduleNumber: 4,
        title: "Large Language Models",
        topics: [
          "LLM architecture fundamentals",
          "Embeddings",
          "Model selection",
          "AI APIs",
          "Fine-tuning fundamentals",
          "Model evaluation",
        ],
        labExercise: "Generate text embeddings and compare model responses via API.",
      },
      {
        moduleNumber: 5,
        title: "Retrieval-Augmented Generation",
        topics: [
          "Document processing",
          "Text chunking",
          "Vector embeddings",
          "Vector databases",
          "Semantic search",
          "RAG pipelines",
          "RAG evaluation",
        ],
        labExercise: "Build a semantic search and RAG pipeline over PDF documents.",
      },
      {
        moduleNumber: 6,
        title: "AI Agents",
        topics: [
          "AI agent architecture",
          "Tool calling",
          "Function calling",
          "Agent workflows",
          "Multi-agent concepts",
          "Agent memory",
          "Agent safety and evaluation",
        ],
        labExercise: "Implement a tool-calling agent with structured function schemas.",
      },
      {
        moduleNumber: 7,
        title: "AI Application Development",
        topics: [
          "FastAPI",
          "Python backend",
          "AI API integration",
          "Database integration",
          "Authentication",
          "AI application deployment",
        ],
        labExercise: "Deploy a FastAPI AI service with authentication and database persistence.",
      },
    ],
  },
  {
    trackNumber: "02",
    slug: "full-stack-web-development",
    title: "Full Stack Web Development",
    category: "Web Development",
    shortDescription:
      "Build production web applications from HTML5, CSS3, JavaScript, and TypeScript to React.js, Next.js, Node.js, PostgreSQL, and Vercel.",
    overview:
      "A complete 10-module engineering track covering modern frontend, backend, relational and NoSQL databases, authentication, SEO, and cloud deployment.",
    whoShouldLearn: [
      "Students aspiring to become Full Stack or Frontend/Backend Developers",
      "Beginners seeking structured, project-based web engineering",
      "Developers upgrading to TypeScript, React.js, and Next.js App Router",
    ],
    prerequisites: [
      "Basic computer familiarity; no prior coding experience required",
    ],
    level: "Beginner to Advanced",
    accessType: "Foundation Free / Advanced Paid",
    isFreeFilterable: true,
    isPaidFilterable: true,
    duration: "Schedule announced per batch",
    trainingMode: "Online / Offline / Campus (subject to batch confirmation)",
    feeStatus: "Foundation modules eligible for MYRA students; enquire for advanced batch fees",
    image: "/images/about-mentorship.jpg",
    imageAlt: "Full Stack Web Development mentorship and coding",
    tools: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Node.js", "PostgreSQL", "MongoDB", "Git"],
    careerOpportunities: [
      "Full Stack Developer",
      "Frontend Engineer (React / Next.js)",
      "Backend Developer (Node.js)",
      "Web Application Developer",
    ],
    learningOutcomes: [
      "Build accessible, responsive interfaces with semantic HTML5 and CSS3 Grid/Flexbox.",
      "Write type-safe JavaScript and TypeScript for browser and server.",
      "Architect full-stack Next.js App Router applications with SSR and API routes.",
      "Design REST APIs with Node.js, Express.js, PostgreSQL, and MongoDB.",
      "Deploy tested applications using Git, GitHub, environment variables, and Vercel.",
    ],
    practicalExercises: [
      "Responsive multi-section landing page using Flexbox and CSS Grid",
      "Interactive DOM & Fetch API web app in JavaScript",
      "Next.js App Router CRUD app with PostgreSQL and authentication",
    ],
    projects: [
      "College Management Portal",
      "E-commerce Website",
      "Job Portal",
      "Student Enquiry Management System",
    ],
    modules: [
      {
        moduleNumber: 1,
        title: "Web Fundamentals",
        topics: [
          "Internet architecture",
          "Client-server architecture",
          "HTTP and HTTPS",
          "DNS and hosting",
        ],
        labExercise: "Inspect HTTP request/response headers and DNS resolution.",
      },
      {
        moduleNumber: 2,
        title: "HTML5",
        topics: ["Semantic HTML", "Forms", "Tables", "Multimedia", "Accessibility"],
        labExercise: "Create an accessible semantic HTML5 registration form.",
      },
      {
        moduleNumber: 3,
        title: "CSS3",
        topics: [
          "Selectors",
          "Box model",
          "Flexbox",
          "CSS Grid",
          "Responsive design",
          "Animations",
        ],
        labExercise: "Build a responsive card grid layout with Flexbox and CSS Grid.",
      },
      {
        moduleNumber: 4,
        title: "JavaScript",
        topics: [
          "Variables and data types",
          "Functions",
          "Arrays and objects",
          "DOM manipulation",
          "Events",
          "ES6+",
          "Promises",
          "Async and await",
          "Fetch API",
        ],
        labExercise: "Build an async data-fetching dashboard using Fetch API and DOM updates.",
      },
      {
        moduleNumber: 5,
        title: "TypeScript",
        topics: ["Types", "Interfaces", "Generics", "Type safety", "Modules"],
        labExercise: "Refactor a JavaScript module into strictly typed TypeScript.",
      },
      {
        moduleNumber: 6,
        title: "React.js",
        topics: [
          "Components",
          "JSX",
          "Props and state",
          "Hooks",
          "Context API",
          "Routing",
          "API integration",
        ],
        labExercise: "Build a multi-view React application with Hooks and Context state.",
      },
      {
        moduleNumber: 7,
        title: "Next.js",
        topics: [
          "App Router",
          "Server Components",
          "Client Components",
          "Server-side rendering",
          "Static generation",
          "API routes",
          "Authentication",
          "SEO",
        ],
        labExercise: "Create a Next.js App Router app with dynamic routes and metadata.",
      },
      {
        moduleNumber: 8,
        title: "Backend Development",
        topics: [
          "Node.js",
          "Express.js",
          "REST APIs",
          "Authentication and authorization",
          "Error handling",
          "File uploads",
        ],
        labExercise: "Build a REST API with Express.js, error middleware, and auth.",
      },
      {
        moduleNumber: 9,
        title: "Database",
        topics: [
          "SQL",
          "PostgreSQL",
          "MongoDB",
          "Data modelling",
          "CRUD operations",
          "Database security",
        ],
        labExercise: "Design a normalized PostgreSQL schema and perform CRUD queries.",
      },
      {
        moduleNumber: 10,
        title: "Deployment",
        topics: [
          "Git",
          "GitHub",
          "Environment variables",
          "Vercel",
          "Testing",
          "Debugging",
        ],
        labExercise: "Configure environment variables and deploy a full-stack app to Vercel.",
      },
    ],
  },
  {
    trackNumber: "03",
    slug: "data-science-analytics-data-engineering",
    title: "Data Science, Data Analytics & Data Engineering",
    category: "Data & Analytics",
    shortDescription:
      "Learn statistics, Python, SQL, Power BI, Tableau, Machine Learning, Deep Learning, Apache Spark, and MLOps.",
    overview:
      "An end-to-end data track combining analytical foundations, business intelligence dashboards, predictive machine learning, and scalable data engineering pipelines.",
    whoShouldLearn: [
      "Students pursuing careers in Data Analytics, Data Science, or Data Engineering",
      "Graduates looking to master SQL, Python, Power BI, and ML",
    ],
    prerequisites: [
      "High-school mathematics and basic computer literacy",
    ],
    level: "Beginner to Advanced",
    accessType: "Paid Program",
    isFreeFilterable: false,
    isPaidFilterable: true,
    duration: "Schedule announced per batch",
    trainingMode: "Online / Offline / Campus (subject to batch confirmation)",
    feeStatus: "Paid professional program — enquire for batch fees",
    image: "/images/student-support.jpg",
    imageAlt: "Data Science, Analytics and Data Engineering study session",
    tools: ["Python", "NumPy", "Pandas", "SQL", "Power BI", "Tableau", "Scikit-learn", "Apache Spark"],
    careerOpportunities: [
      "Data Analyst",
      "Data Scientist",
      "Data Engineer",
      "Business Intelligence Analyst",
    ],
    learningOutcomes: [
      "Apply probability, hypothesis testing, and regression to real datasets.",
      "Write optimized SQL queries using JOINs, CTEs, and window functions.",
      "Design executive dashboards in Power BI, Tableau, Matplotlib, and Seaborn.",
      "Train and evaluate supervised/unsupervised ML models and deep learning basics.",
      "Build ETL/ELT data pipelines and understand MLOps deployment.",
    ],
    practicalExercises: [
      "Exploratory data analysis and cleaning in Pandas",
      "Complex SQL analytical queries with window functions and CTEs",
      "Interactive Power BI / Tableau business reporting dashboard",
    ],
    projects: [
      "Sales Analytics Dashboard",
      "Student Performance Prediction",
      "Customer Analytics",
      "Automated Reporting Pipeline",
    ],
    modules: [
      {
        moduleNumber: 1,
        title: "Mathematics and Statistics",
        topics: [
          "Descriptive statistics",
          "Probability",
          "Distributions",
          "Hypothesis testing",
          "Correlation",
          "Regression",
        ],
        labExercise: "Perform hypothesis testing and correlation analysis on sample data.",
      },
      {
        moduleNumber: 2,
        title: "Python for Data",
        topics: [
          "Python",
          "NumPy",
          "Pandas",
          "Data cleaning",
          "Data manipulation",
        ],
        labExercise: "Clean and transform a multi-table dataset using Pandas.",
      },
      {
        moduleNumber: 3,
        title: "SQL",
        topics: [
          "SELECT and WHERE",
          "JOIN",
          "GROUP BY",
          "Subqueries",
          "CTEs",
          "Window functions",
          "Query optimization",
        ],
        labExercise: "Write ranking and cohort queries using CTEs and window functions.",
      },
      {
        moduleNumber: 4,
        title: "Data Visualization",
        topics: [
          "Matplotlib",
          "Seaborn",
          "Power BI",
          "Tableau",
          "Dashboard design",
          "Business reporting",
        ],
        labExercise: "Build a multi-chart KPI dashboard with filters.",
      },
      {
        moduleNumber: 5,
        title: "Machine Learning",
        topics: [
          "Supervised learning",
          "Unsupervised learning",
          "Regression",
          "Classification",
          "Clustering",
          "Model evaluation",
        ],
        labExercise: "Train and evaluate a classification model with cross-validation.",
      },
      {
        moduleNumber: 6,
        title: "Advanced Data Science",
        topics: [
          "Feature engineering",
          "Neural networks",
          "Deep learning",
          "NLP",
          "Time-series analysis",
        ],
        labExercise: "Build a time-series forecasting and feature engineering notebook.",
      },
      {
        moduleNumber: 7,
        title: "Data Engineering",
        topics: [
          "ETL and ELT",
          "Data pipelines",
          "Data warehouses",
          "Apache Spark fundamentals",
          "Data quality",
          "Workflow orchestration",
        ],
        labExercise: "Design an automated ETL pipeline with data quality checks.",
      },
      {
        moduleNumber: 8,
        title: "MLOps",
        topics: [
          "Model deployment",
          "Model monitoring",
          "Version control",
          "ML pipelines",
        ],
        labExercise: "Package a trained model into a reproducible inference pipeline.",
      },
    ],
  },
  {
    trackNumber: "04",
    slug: "cloud-computing-devops",
    title: "Cloud Computing & DevOps",
    category: "Cloud & DevOps",
    shortDescription:
      "Master Linux, networking, AWS, Azure, Google Cloud, GitHub Actions CI/CD, Docker, Kubernetes, Terraform, and DevSecOps.",
    overview:
      "A 9-module infrastructure and automation track preparing learners to architect, containerize, deploy, monitor, and secure modern cloud workloads.",
    whoShouldLearn: [
      "Students aiming for Cloud Engineer, DevOps, or SRE roles",
      "Developers wanting to master Docker, Kubernetes, and CI/CD",
    ],
    prerequisites: [
      "Basic familiarity with operating systems and command-line concepts",
    ],
    level: "Intermediate",
    accessType: "Paid Program",
    isFreeFilterable: false,
    isPaidFilterable: true,
    duration: "Schedule announced per batch",
    trainingMode: "Online / Offline / Campus (subject to batch confirmation)",
    feeStatus: "Paid professional program — enquire for batch fees",
    image: "/images/hero-myra-counselling.jpg",
    imageAlt: "Cloud Computing and DevOps infrastructure training",
    tools: ["Linux", "AWS", "Microsoft Azure", "Google Cloud", "GitHub Actions", "Docker", "Kubernetes", "Terraform", "Prometheus", "Grafana"],
    careerOpportunities: [
      "Cloud Engineer",
      "DevOps Engineer",
      "Site Reliability Engineer (SRE)",
      "Infrastructure Automation Engineer",
    ],
    learningOutcomes: [
      "Administer Linux systems, processes, permissions, and shell scripts.",
      "Configure cloud compute, storage, networking, and IAM across AWS, Azure, and GCP.",
      "Automate builds and deployments with GitHub Actions CI/CD.",
      "Containerize applications with Docker and orchestrate with Kubernetes.",
      "Provision infrastructure with Terraform and monitor with Prometheus & Grafana.",
    ],
    practicalExercises: [
      "Linux shell scripting and process management lab",
      "Docker Compose multi-container application setup",
      "Kubernetes Deployment, Service, and ConfigMap lab",
    ],
    projects: [
      "Cloud-hosted Application",
      "Automated Deployment Pipeline",
      "Containerized Application with Monitoring",
    ],
    modules: [
      {
        moduleNumber: 1,
        title: "Linux Fundamentals",
        topics: [
          "Linux commands",
          "File permissions",
          "Processes",
          "Shell scripting",
          "System administration",
        ],
        labExercise: "Write a bash script for automated log rotation and health checks.",
      },
      {
        moduleNumber: 2,
        title: "Networking",
        topics: [
          "IP addressing",
          "DNS",
          "TCP/IP",
          "HTTP and HTTPS",
          "Firewalls",
          "Load balancing",
        ],
        labExercise: "Configure firewall rules and test DNS/TCP connectivity.",
      },
      {
        moduleNumber: 3,
        title: "Cloud Fundamentals",
        topics: [
          "Cloud computing concepts",
          "IaaS, PaaS and SaaS",
          "Public and private cloud",
          "Virtual machines",
          "Cloud storage",
          "IAM",
        ],
        labExercise: "Set up least-privilege IAM roles and cloud storage buckets.",
      },
      {
        moduleNumber: 4,
        title: "Cloud Platforms",
        topics: [
          "AWS",
          "Microsoft Azure",
          "Google Cloud",
          "Compute services",
          "Storage services",
          "Cloud databases",
          "Cloud networking",
        ],
        labExercise: "Deploy a virtual machine and managed database in the cloud.",
      },
      {
        moduleNumber: 5,
        title: "Git and CI/CD",
        topics: [
          "Git",
          "GitHub",
          "Branching",
          "Merging",
          "GitHub Actions",
          "CI/CD pipelines",
        ],
        labExercise: "Create a GitHub Actions workflow for automated testing and builds.",
      },
      {
        moduleNumber: 6,
        title: "Docker",
        topics: [
          "Container fundamentals",
          "Docker images",
          "Containers",
          "Docker Compose",
          "Container networking",
        ],
        labExercise: "Write a multi-stage Dockerfile and Docker Compose stack.",
      },
      {
        moduleNumber: 7,
        title: "Kubernetes",
        topics: [
          "Pods",
          "Deployments",
          "Services",
          "ConfigMaps",
          "Secrets",
          "Scaling",
          "Orchestration",
        ],
        labExercise: "Deploy and scale a containerized app on Kubernetes.",
      },
      {
        moduleNumber: 8,
        title: "Infrastructure and Monitoring",
        topics: [
          "Terraform",
          "Infrastructure as Code",
          "Prometheus",
          "Grafana",
          "Logging",
          "Monitoring",
        ],
        labExercise: "Provision cloud resources with Terraform and visualize metrics in Grafana.",
      },
      {
        moduleNumber: 9,
        title: "DevSecOps and FinOps",
        topics: [
          "Secure CI/CD",
          "Dependency scanning",
          "Cloud cost management",
          "Resource optimization",
        ],
        labExercise: "Add dependency scanning to CI/CD and audit cloud resource costs.",
      },
    ],
  },
  {
    trackNumber: "05",
    slug: "cybersecurity-ethical-hacking",
    title: "Cybersecurity & Ethical Hacking",
    category: "Cybersecurity",
    shortDescription:
      "Learn defensive security, OWASP Top 10, authorized ethical hacking, SIEM, incident response, and cloud/AI security in controlled labs.",
    overview:
      "A 7-module security track focused on defensive architecture, web application security, authorized vulnerability assessment, and security operations. All practical exercises use authorized environments and controlled labs.",
    whoShouldLearn: [
      "Students interested in Cybersecurity, SOC Analysis, and AppSec",
      "Developers wanting to write secure web applications",
    ],
    prerequisites: [
      "Basic familiarity with computers, networking, and operating systems",
    ],
    level: "Beginner to Intermediate",
    accessType: "Paid Program",
    isFreeFilterable: false,
    isPaidFilterable: true,
    duration: "Schedule announced per batch",
    trainingMode: "Online / Offline / Campus (subject to batch confirmation)",
    feeStatus: "Paid professional program — enquire for batch fees",
    image: "/images/services-guidance.jpg",
    imageAlt: "Cybersecurity and Ethical Hacking controlled lab training",
    tools: ["Linux", "Wireshark", "OWASP ZAP", "SIEM", "Cloud IAM"],
    careerOpportunities: [
      "SOC Analyst",
      "Cybersecurity Analyst",
      "Application Security Engineer",
      "Junior Penetration Tester (Authorized)",
    ],
    learningOutcomes: [
      "Apply the CIA Triad, risk management, and security policy principles.",
      "Harden Windows/Linux systems and analyze security logs.",
      "Identify and mitigate OWASP Top 10 web vulnerabilities.",
      "Conduct authorized vulnerability assessments in controlled lab environments.",
      "Monitor SIEM events and execute incident response playbooks.",
    ],
    practicalExercises: [
      "Controlled lab network traffic and firewall rule analysis",
      "OWASP Top 10 vulnerability remediation in a sandboxed web app",
      "SIEM log investigation and incident response tabletop exercise",
    ],
    projects: [
      "Controlled Lab Security Assessment",
      "Security Log Analysis",
      "Incident Response Simulation",
    ],
    modules: [
      {
        moduleNumber: 1,
        title: "Cybersecurity Fundamentals",
        topics: [
          "CIA Triad",
          "Threats and vulnerabilities",
          "Risk management",
          "Security policies",
        ],
        labExercise: "Perform a basic risk assessment for a sample organization.",
      },
      {
        moduleNumber: 2,
        title: "Networking Security",
        topics: [
          "TCP/IP security",
          "Firewalls",
          "VPN",
          "DNS security",
          "Network monitoring",
        ],
        labExercise: "Analyze packet captures in a controlled lab network.",
      },
      {
        moduleNumber: 3,
        title: "Operating System Security",
        topics: [
          "Windows security",
          "Linux security",
          "Permissions",
          "System hardening",
          "Log analysis",
        ],
        labExercise: "Audit Linux file permissions and inspect system auth logs.",
      },
      {
        moduleNumber: 4,
        title: "Web Application Security",
        topics: [
          "OWASP Top 10",
          "Authentication security",
          "Access control",
          "Session management",
          "Secure coding",
        ],
        labExercise: "Identify and patch common OWASP Top 10 flaws in a lab app.",
      },
      {
        moduleNumber: 5,
        title: "Ethical Hacking",
        topics: [
          "Legal and ethical boundaries",
          "Authorized security testing",
          "Vulnerability assessment",
          "Security testing methodology",
          "Controlled lab practice",
        ],
        labExercise: "Run an authorized vulnerability scan inside a controlled lab.",
      },
      {
        moduleNumber: 6,
        title: "Security Operations",
        topics: [
          "SIEM",
          "Security event monitoring",
          "Incident response",
          "Threat intelligence",
          "Log investigation",
        ],
        labExercise: "Triage simulated security alerts and document an incident report.",
      },
      {
        moduleNumber: 7,
        title: "Cloud and AI Security",
        topics: [
          "Cloud IAM",
          "Data protection",
          "Cloud security risks",
          "AI security",
          "Privacy and governance",
        ],
        labExercise: "Review cloud IAM policies for least-privilege compliance.",
      },
    ],
  },
  {
    trackNumber: "06",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    category: "Mobile Development",
    shortDescription:
      "Build cross-platform mobile apps with Flutter & Dart, REST APIs, Firebase Authentication, Cloud Firestore, and app publishing.",
    overview:
      "A 12-module mobile engineering track covering Dart programming, Flutter UI architecture, state management, Firebase backend integration, testing, and store publishing.",
    whoShouldLearn: [
      "Students wanting to build Android and iOS apps from a single codebase",
      "Developers learning Flutter, Dart, and Firebase",
    ],
    prerequisites: [
      "Basic computer literacy; programming fundamentals are covered in Module 1",
    ],
    level: "Beginner to Intermediate",
    accessType: "Paid Program",
    isFreeFilterable: false,
    isPaidFilterable: true,
    duration: "Schedule announced per batch",
    trainingMode: "Online / Offline / Campus (subject to batch confirmation)",
    feeStatus: "Paid professional program — enquire for batch fees",
    image: "/images/about-mentorship.jpg",
    imageAlt: "Mobile Application Development with Flutter and Dart",
    tools: ["Dart", "Flutter", "REST APIs", "Firebase Auth", "Cloud Firestore", "Push Notifications"],
    careerOpportunities: [
      "Flutter Developer",
      "Mobile Application Developer",
      "Cross-Platform App Engineer",
    ],
    learningOutcomes: [
      "Write clean, object-oriented Dart code.",
      "Design responsive mobile layouts using Flutter widgets.",
      "Implement navigation, state management, and REST API integration.",
      "Integrate Firebase Authentication, Cloud Firestore, and push notifications.",
      "Test, debug, optimize, and prepare apps for store publishing.",
    ],
    practicalExercises: [
      "Responsive multi-screen Flutter UI with custom widgets",
      "REST API data fetching and local state management",
      "Firebase Auth and Cloud Firestore real-time sync",
    ],
    projects: [
      "Student Learning App",
      "College Discovery App",
      "Appointment Booking Application",
    ],
    modules: [
      {
        moduleNumber: 1,
        title: "Programming Fundamentals",
        topics: ["Variables, control flow, functions, and OOP basics"],
        labExercise: "Build a console-based Dart utility.",
      },
      {
        moduleNumber: 2,
        title: "Mobile Application Architecture",
        topics: ["Mobile lifecycle, layered architecture, and separation of concerns"],
        labExercise: "Structure a clean Flutter project directory.",
      },
      {
        moduleNumber: 3,
        title: "Flutter and Dart",
        topics: ["Flutter SDK setup, Dart null safety, and async programming"],
        labExercise: "Create your first stateful Flutter application.",
      },
      {
        moduleNumber: 4,
        title: "Widgets and Layouts",
        topics: ["Stateless/Stateful widgets, Flex, ListView, and responsive sizing"],
        labExercise: "Build a responsive course catalog screen.",
      },
      {
        moduleNumber: 5,
        title: "Navigation and State Management",
        topics: ["Named routes, deep linking, and reactive state patterns"],
        labExercise: "Implement multi-tab navigation with shared app state.",
      },
      {
        moduleNumber: 6,
        title: "REST API Integration",
        topics: ["HTTP requests, JSON serialization, and error handling"],
        labExercise: "Fetch and display live data from a REST API.",
      },
      {
        moduleNumber: 7,
        title: "Firebase Authentication",
        topics: ["Email/password auth, session persistence, and protected routes"],
        labExercise: "Add sign-in and sign-up flows with Firebase Auth.",
      },
      {
        moduleNumber: 8,
        title: "Cloud Firestore",
        topics: ["Collections, documents, real-time streams, and security rules"],
        labExercise: "Store and stream user records in Cloud Firestore.",
      },
      {
        moduleNumber: 9,
        title: "Push Notifications",
        topics: ["FCM setup, foreground/background notifications, and deep links"],
        labExercise: "Configure test push notifications for an app.",
      },
      {
        moduleNumber: 10,
        title: "Testing and Debugging",
        topics: ["Unit tests, widget tests, and DevTools debugging"],
        labExercise: "Write widget tests for core user flows.",
      },
      {
        moduleNumber: 11,
        title: "Performance Optimization",
        topics: ["Widget rebuild optimization, image caching, and profiling"],
        labExercise: "Profile and optimize list scrolling performance.",
      },
      {
        moduleNumber: 12,
        title: "App Publishing",
        topics: ["App signing, store metadata, and release builds"],
        labExercise: "Generate a release build and publishing checklist.",
      },
    ],
  },
  {
    trackNumber: "07",
    slug: "rpa-intelligent-automation",
    title: "Robotic Process Automation & Intelligent Automation",
    category: "Automation & RPA",
    shortDescription:
      "Automate business workflows using Python automation, APIs, Microsoft Power Automate, UiPath fundamentals, and AI document processing.",
    overview:
      "A 12-module automation track teaching students how to map repetitive business processes and automate them reliably using Python, APIs, Power Automate, UiPath, and AI.",
    whoShouldLearn: [
      "Students aiming for RPA Developer or Business Process Automation roles",
      "Operations and IT learners interested in intelligent workflow automation",
    ],
    prerequisites: [
      "Basic computer literacy and familiarity with spreadsheets or web forms",
    ],
    level: "Beginner to Intermediate",
    accessType: "Paid Program",
    isFreeFilterable: false,
    isPaidFilterable: true,
    duration: "Schedule announced per batch",
    trainingMode: "Online / Offline / Campus (subject to batch confirmation)",
    feeStatus: "Paid professional program — enquire for batch fees",
    image: "/images/student-support.jpg",
    imageAlt: "RPA and Intelligent Automation workflow training",
    tools: ["Python", "REST APIs", "Microsoft Power Automate", "UiPath", "AI Document Processing"],
    careerOpportunities: [
      "RPA Developer",
      "Intelligent Automation Analyst",
      "Workflow Automation Specialist",
    ],
    learningOutcomes: [
      "Map and evaluate business processes suitable for automation.",
      "Build Python and API-driven automation scripts.",
      "Create cloud and desktop workflows in Microsoft Power Automate and UiPath.",
      "Integrate AI-powered document extraction and human-in-the-loop approvals.",
    ],
    practicalExercises: [
      "Process mapping and ROI/feasibility worksheet",
      "Python script for automated CSV/email/API processing",
      "Power Automate approval workflow with notifications",
    ],
    projects: [
      "Automated Enquiry Processing",
      "Document Data Extraction",
      "Student Admission Workflow",
    ],
    modules: [
      {
        moduleNumber: 1,
        title: "Automation Fundamentals",
        topics: ["Introduction to RPA, attended vs unattended bots, and use cases"],
        labExercise: "Identify automation candidates in a sample office workflow.",
      },
      {
        moduleNumber: 2,
        title: "Process Mapping",
        topics: ["As-is vs to-be process diagrams and exception paths"],
        labExercise: "Create a flowchart for an admission enquiry process.",
      },
      {
        moduleNumber: 3,
        title: "Python Automation",
        topics: ["File handling, Excel/CSV automation, and scheduled scripts"],
        labExercise: "Automate report generation from CSV files.",
      },
      {
        moduleNumber: 4,
        title: "API Automation",
        topics: ["Webhooks, REST APIs, JSON payloads, and auth tokens"],
        labExercise: "Connect two services using a Python API script.",
      },
      {
        moduleNumber: 5,
        title: "Web Automation",
        topics: ["Browser selectors, form automation, and reliable waits"],
        labExercise: "Automate a repetitive form-entry task in a test sandbox.",
      },
      {
        moduleNumber: 6,
        title: "Microsoft Power Automate",
        topics: ["Cloud flows, triggers, connectors, and conditions"],
        labExercise: "Build an automated email-to-spreadsheet flow.",
      },
      {
        moduleNumber: 7,
        title: "UiPath Fundamentals",
        topics: ["UiPath Studio, sequences, flowcharts, and selectors"],
        labExercise: "Build a basic desktop automation sequence in UiPath.",
      },
      {
        moduleNumber: 8,
        title: "Workflow Orchestration",
        topics: ["Queues, retries, scheduling, and error handling"],
        labExercise: "Add retry logic and error notifications to a workflow.",
      },
      {
        moduleNumber: 9,
        title: "AI-powered Automation",
        topics: ["Combining LLMs and classifiers with automation workflows"],
        labExercise: "Route incoming enquiries by category using AI.",
      },
      {
        moduleNumber: 10,
        title: "Document Processing",
        topics: ["OCR basics, structured field extraction, and validation"],
        labExercise: "Extract key fields from sample PDF forms.",
      },
      {
        moduleNumber: 11,
        title: "Human Approval Workflows",
        topics: ["Human-in-the-loop reviews, escalation, and audit trails"],
        labExercise: "Add a manager approval step to an automated flow.",
      },
      {
        moduleNumber: 12,
        title: "Automation Monitoring",
        topics: ["Execution logs, SLA tracking, and maintenance"],
        labExercise: "Build a monitoring checklist and failure alert.",
      },
    ],
  },
  {
    trackNumber: "08",
    slug: "iot-robotics",
    title: "Internet of Things (IoT) & Robotics",
    category: "IoT & Robotics",
    shortDescription:
      "Explore electronics, digital/analog circuits, Arduino, ESP32, Embedded C/C++, Raspberry Pi, MQTT, cloud IoT, and robotics.",
    overview:
      "A 12-module hardware-meets-software track connecting electronics fundamentals and embedded programming with cloud-connected IoT systems and robotics.",
    whoShouldLearn: [
      "Engineering students (ECE, EEE, CSE, Mechanical) interested in IoT and Robotics",
      "Makers and learners building smart hardware prototypes",
    ],
    prerequisites: [
      "Basic science/mathematics background; electronics taught from fundamentals",
    ],
    level: "Beginner to Intermediate",
    accessType: "Paid Program",
    isFreeFilterable: false,
    isPaidFilterable: true,
    duration: "Schedule announced per batch",
    trainingMode: "Offline / Campus / Hybrid (subject to lab availability)",
    feeStatus: "Paid professional program — enquire for batch fees",
    image: "/images/hero-myra-seminar.jpg",
    imageAlt: "Internet of Things and Robotics hardware lab",
    tools: ["Arduino", "ESP32", "Embedded C/C++", "Raspberry Pi", "MQTT", "Cloud IoT"],
    careerOpportunities: [
      "IoT Engineer",
      "Embedded Systems Developer",
      "Robotics Prototype Engineer",
    ],
    learningOutcomes: [
      "Understand voltage, current, digital/analog circuits, sensors, and actuators.",
      "Program microcontrollers using Arduino, ESP32, and Embedded C/C++.",
      "Use Raspberry Pi and MQTT protocols for cloud-connected IoT telemetry.",
      "Apply IoT security best practices to connected devices.",
    ],
    practicalExercises: [
      "Sensor reading and actuator control on Arduino/ESP32",
      "MQTT publish/subscribe telemetry to a cloud dashboard",
      "Raspberry Pi edge script for environmental data logging",
    ],
    projects: [
      "Smart Attendance System",
      "Environmental Monitoring",
      "Smart Irrigation System",
    ],
    modules: [
      {
        moduleNumber: 1,
        title: "Electronics Fundamentals",
        topics: ["Voltage, current, resistance, Ohm's law, and breadboarding"],
        labExercise: "Assemble and test a basic LED & resistor circuit.",
      },
      {
        moduleNumber: 2,
        title: "Digital and Analog Circuits",
        topics: ["Digital logic, ADC/DAC, PWM, and signal conditioning"],
        labExercise: "Read analog sensor values and control PWM output.",
      },
      {
        moduleNumber: 3,
        title: "Sensors and Actuators",
        topics: ["Temperature, ultrasonic, IR sensors, relays, and motors"],
        labExercise: "Interface an ultrasonic distance sensor with a buzzer.",
      },
      {
        moduleNumber: 4,
        title: "Arduino Programming",
        topics: ["Arduino IDE, pin modes, serial monitor, and libraries"],
        labExercise: "Write an Arduino sketch to log sensor readings.",
      },
      {
        moduleNumber: 5,
        title: "ESP32",
        topics: ["Wi-Fi/Bluetooth capabilities, GPIOs, and low-power modes"],
        labExercise: "Connect an ESP32 to Wi-Fi and serve a status page.",
      },
      {
        moduleNumber: 6,
        title: "Embedded C/C++",
        topics: ["Pointers, structs, interrupts, and memory awareness"],
        labExercise: "Implement an interrupt-driven button handler.",
      },
      {
        moduleNumber: 7,
        title: "Raspberry Pi",
        topics: ["Linux on Pi, GPIO control with Python, and edge computing"],
        labExercise: "Run a Python sensor-logging script on Raspberry Pi.",
      },
      {
        moduleNumber: 8,
        title: "IoT Communication Protocols",
        topics: ["UART, I2C, SPI, HTTP, and CoAP overview"],
        labExercise: "Read data from an I2C sensor module.",
      },
      {
        moduleNumber: 9,
        title: "MQTT",
        topics: ["Broker, topics, QoS levels, and publish/subscribe"],
        labExercise: "Publish sensor telemetry to an MQTT broker.",
      },
      {
        moduleNumber: 10,
        title: "Cloud-connected IoT",
        topics: ["Cloud ingestion, dashboards, alerts, and remote control"],
        labExercise: "Display live device telemetry on a cloud dashboard.",
      },
      {
        moduleNumber: 11,
        title: "Robotics Fundamentals",
        topics: ["Motor drivers, kinematics basics, and obstacle avoidance"],
        labExercise: "Control a two-wheel robot chassis with motor drivers.",
      },
      {
        moduleNumber: 12,
        title: "IoT Security",
        topics: ["Device authentication, TLS, firmware updates, and network hygiene"],
        labExercise: "Audit an IoT prototype for common security gaps.",
      },
    ],
  },
  {
    trackNumber: "09",
    slug: "ui-ux-design-product-development",
    title: "UI/UX Design & Product Development",
    category: "UI/UX & Product",
    shortDescription:
      "Master design principles, user research, personas, wireframing, Figma, prototyping, design systems, accessibility, and developer handoff.",
    overview:
      "A 12-module product design track covering user-centered research, information architecture, high-fidelity Figma systems, accessibility, usability testing, and engineering handoff.",
    whoShouldLearn: [
      "Students aspiring to become UI/UX Designers or Product Designers",
      "Frontend developers wanting to strengthen visual and UX design skills",
    ],
    prerequisites: [
      "Creative curiosity and basic computer literacy; no prior design tool experience required",
    ],
    level: "Beginner to Intermediate",
    accessType: "Paid Program",
    isFreeFilterable: false,
    isPaidFilterable: true,
    duration: "Schedule announced per batch",
    trainingMode: "Online / Offline / Campus (subject to batch confirmation)",
    feeStatus: "Paid professional program — enquire for batch fees",
    image: "/images/hero-myra-counselling.jpg",
    imageAlt: "UI/UX Design and Product Development studio",
    tools: ["Figma", "FigJam", "Design Systems", "Prototyping", "WCAG Accessibility"],
    careerOpportunities: [
      "UI/UX Designer",
      "Product Designer",
      "Interaction Designer",
      "Design Systems Specialist",
    ],
    learningOutcomes: [
      "Conduct user research, build personas, and map user journeys.",
      "Create low-fidelity wireframes and high-fidelity Figma interfaces.",
      "Build reusable design systems with tokens, typography, and components.",
      "Design accessible, responsive interfaces and run usability tests.",
      "Prepare clean specifications for developer handoff.",
    ],
    practicalExercises: [
      "User persona and journey map in FigJam",
      "Responsive component library and auto-layout in Figma",
      "Interactive clickable prototype and usability test script",
    ],
    projects: [
      "College Website Redesign",
      "Student Dashboard",
      "Mobile Application Prototype",
    ],
    modules: [
      {
        moduleNumber: 1,
        title: "Design Principles",
        topics: ["Hierarchy, contrast, alignment, spacing, and typography"],
        labExercise: "Critique and improve the visual hierarchy of a sample screen.",
      },
      {
        moduleNumber: 2,
        title: "User Research",
        topics: ["Interviews, surveys, competitive analysis, and synthesis"],
        labExercise: "Draft a 5-question user interview guide.",
      },
      {
        moduleNumber: 3,
        title: "User Personas",
        topics: ["Goals, pain points, behaviors, and empathy maps"],
        labExercise: "Create two evidence-based student personas.",
      },
      {
        moduleNumber: 4,
        title: "User Journey Mapping",
        topics: ["Touchpoints, emotions, friction points, and opportunities"],
        labExercise: "Map the end-to-end college admission discovery journey.",
      },
      {
        moduleNumber: 5,
        title: "Wireframing",
        topics: ["Information architecture, user flows, and low-fi wireframes"],
        labExercise: "Sketch wireframes for a 3-screen mobile flow.",
      },
      {
        moduleNumber: 6,
        title: "Figma",
        topics: ["Frames, auto-layout, constraints, styles, and components"],
        labExercise: "Build a responsive navigation bar and card component in Figma.",
      },
      {
        moduleNumber: 7,
        title: "Prototyping",
        topics: ["Interactive flows, micro-interactions, and smart animate"],
        labExercise: "Link screens into a clickable user flow.",
      },
      {
        moduleNumber: 8,
        title: "Design Systems",
        topics: ["Color tokens, type scales, component variants, and documentation"],
        labExercise: "Create a mini design system with buttons, inputs, and cards.",
      },
      {
        moduleNumber: 9,
        title: "Responsive Interface Design",
        topics: ["Desktop, tablet, and mobile breakpoints and grid systems"],
        labExercise: "Adapt a desktop dashboard layout for mobile.",
      },
      {
        moduleNumber: 10,
        title: "Accessibility",
        topics: ["WCAG contrast, focus states, readable typography, and alt text"],
        labExercise: "Audit a UI screen for color contrast and keyboard focus.",
      },
      {
        moduleNumber: 11,
        title: "Usability Testing",
        topics: ["Test tasks, observation, feedback synthesis, and iteration"],
        labExercise: "Run a 15-minute usability test with a peer and log findings.",
      },
      {
        moduleNumber: 12,
        title: "Product Thinking and Developer Handoff",
        topics: ["Product scope, edge cases, specs, and Dev Mode handoff"],
        labExercise: "Prepare annotated Figma specs for developer handoff.",
      },
    ],
  },
];

export const CAREER_LAUNCHPAD_ITEMS: CareerLaunchpadItem[] = [
  {
    title: "Quantitative Aptitude",
    description: "Structured numerical problem-solving for campus assessments.",
  },
  {
    title: "Logical Reasoning",
    description: "Analytical thinking, pattern recognition, and structured logic.",
  },
  {
    title: "Verbal Ability",
    description: "Reading comprehension, grammar accuracy, and vocabulary.",
  },
  {
    title: "Spoken English",
    description: "Guided speaking practice for clarity, fluency, and confidence.",
  },
  {
    title: "Communication Skills",
    description: "Professional verbal and written communication for workplaces.",
  },
  {
    title: "Presentation Skills",
    description: "Structuring ideas and presenting confidently to an audience.",
  },
  {
    title: "Group Discussions",
    description: "Constructive participation, active listening, and articulation.",
  },
  {
    title: "Resume Building",
    description: "Crafting clear, honest, and well-structured student resumes.",
  },
  {
    title: "LinkedIn Profile Development",
    description: "Building a professional digital presence for career networking.",
  },
  {
    title: "GitHub Portfolio",
    description: "Organizing projects, READMEs, and code repositories cleanly.",
  },
  {
    title: "Technical Interview Preparation",
    description: "Core concepts, problem-solving explanations, and project walkthroughs.",
  },
  {
    title: "HR Interview Preparation",
    description: "Answering behavioral questions with clarity and authenticity.",
  },
  {
    title: "Mock Interviews",
    description: "Practice interviews with constructive, actionable feedback.",
  },
  {
    title: "Teamwork and Professional Etiquette",
    description: "Workplace collaboration, time management, and professional conduct.",
  },
];

export const FREE_ACCESS_ITEMS = [
  "Programming Fundamentals",
  "Career Readiness",
  "Aptitude and Reasoning",
  "Communication Skills",
  "Resume and Interview Preparation",
  "Selected Technology Foundation Modules",
];

export const PAID_PROGRAM_ITEMS = [
  "Advanced Generative AI",
  "AI Agent Development",
  "Advanced Full Stack Development",
  "Data Science and Machine Learning",
  "AWS and Azure Cloud",
  "DevOps and Kubernetes",
  "Advanced Cybersecurity",
  "Mobile App Development",
  "Advanced Automation",
  "Specialised Industry Projects",
];

export const TECHVERSE_BENEFITS: TechVerseBenefit[] = [
  {
    title: "Industry-Relevant Knowledge",
    description:
      "Curated 2026 syllabus aligned with current technology domains and evolving industry expectations.",
  },
  {
    title: "Practical Skill Development",
    description:
      "Hands-on lab exercises and real-world projects that go beyond textbook theory.",
  },
  {
    title: "Structured Learning Pathways",
    description:
      "Clear progression from foundational concepts to specialized technology tracks.",
  },
  {
    title: "Professional Communication",
    description:
      "Focused training in spoken English, presentation, and workplace communication.",
  },
  {
    title: "Technical Confidence",
    description:
      "Build the clarity and problem-solving mindset needed to tackle technical challenges.",
  },
  {
    title: "Career Preparation",
    description:
      "Guided resume building, GitHub portfolio setup, and interview readiness support.",
  },
];

export const FUTURE_PLATFORM_MODULES: PlatformModule[] = [
  {
    id: "student-auth",
    title: "Student Registration & Login",
    description: "Dedicated student accounts and secure authentication.",
    status: "Planned",
  },
  {
    id: "student-dashboard",
    title: "Secure Student Dashboard",
    description: "Centralized hub for enrolled courses and training schedules.",
    status: "Planned",
  },
  {
    id: "course-enrolment",
    title: "Course Enrolment & Access Management",
    description: "Automated enrolment and MYRA student eligibility verification.",
    status: "Planned",
  },
  {
    id: "video-live-sessions",
    title: "Online Video Lessons & Live Sessions",
    description: "On-demand recorded modules alongside scheduled live classes.",
    status: "Planned",
  },
  {
    id: "materials-assessments",
    title: "Materials, Quizzes & Assessments",
    description: "Downloadable resources, assignments, quizzes, and test results.",
    status: "Planned",
  },
  {
    id: "progress-certificates-payments",
    title: "Progress Tracking, Certificates & Payments",
    description: "Learning progress, completion certificates, and online fee checkout.",
    status: "Planned",
  },
];
