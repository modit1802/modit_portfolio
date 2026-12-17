export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  stack: string[];
  featured: boolean;
  status: string;
  role: string;
  overview: string;
  challenge: string;
  approach: string[];
  outcomes: { value: string; label: string }[];
  learnings: string[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "network-test-automation",
    number: "01",
    title: "Network Test Automation",
    category: "QA AUTOMATION · NETWORKING",
    year: "2026",
    summary: "Python automation and a Flask dashboard for network-device reset timing, upgrade/reboot monitoring, and test-script analysis.",
    description: "Selected work from my QA Automation internship at Ciena India Private Limited.",
    stack: ["Python", "Flask", "Network Testing", "Git", "Bitbucket"],
    featured: true,
    status: "Internship case study",
    role: "QA Automation Intern",
    overview: "At Ciena, I worked on software validation and product verification tasks around network devices. My contributions focused on reducing repetitive manual work, making timing measurements more consistent, and improving visibility into device performance across software releases.",
    challenge: "The team had recurring validation tasks that involved collecting reset, reboot, and upgrade timings, as well as manually reviewing large sets of test scripts. The process could be time-consuming and made consistent comparison harder.",
    approach: [
      "Built a Python (Flask) web dashboard to monitor upgrade and reboot time across 9 network devices by software release, supporting data-driven detection of performance regressions.",
      "Developed a Python automation tool for Reset Time to Factory Default (RTFD) and Reset Time to User Configuration (RTUC) timing measurements, reducing the process time and removing manual calculation errors.",
      "Automated DUT and IXIA usage counting across batches of 400–500 test scripts, replacing manual script-by-script review.",
      "Debugged automation scripts to improve test reliability and worked through agile sprints, Git, Bitbucket, pull requests, and code reviews.",
    ],
    outcomes: [
      { value: "~25%", label: "less time for reset-time measurement (180 s to 130–140 s)" },
      { value: "~5 sec", label: "to process a batch of 400–500 test scripts for DUT/IXIA counts" },
      { value: "9", label: "network devices represented in the timing dashboard" },
    ],
    learnings: [
      "Automation needs to handle variations in device state and software releases, not just the ideal execution path.",
      "A clear view of timing data makes it easier to spot changes that deserve investigation.",
      "Small utilities can have meaningful impact when they remove repetitive work from an established validation process.",
    ],
    note: "The timings are the results recorded for the workflows described in my resume. Ciena-specific code, internal tooling, configurations, and device details are intentionally not included.",
  },
  {
    slug: "measurepm-platform",
    number: "02",
    title: "MeasurePM Client Portal & Mobile App",
    category: "SOFTWARE ENGINEERING · BACKEND & MOBILE",
    year: "2026",
    summary: "Backend APIs in ASP.NET Core and a Flutter client dashboard built with BLoC state management.",
    description: "Selected work from my Software Developer internship at Measure Practice Management (MeasurePM).",
    stack: ["C#", "ASP.NET Core", "REST APIs", "SQL Server", "Flutter", "BLoC"],
    featured: true,
    status: "Internship case study",
    role: "Software Developer Intern",
    overview: "During my Software Developer internship at Measure Practice Management, I contributed to both backend services and the MeasurePM Flutter mobile application. The work involved implementing API functionality, improving database-backed reporting flows, and building a client-facing dashboard module.",
    challenge: "The product needed reliable client-facing workflows backed by secure APIs and responsive data access. The mobile experience, API contracts, and SQL Server procedures had to work together consistently.",
    approach: [
      "Developed 5+ REST APIs in ASP.NET Core and C# for a client portal, including secure login and authentication.",
      "Optimised SQL Server stored procedures to improve report data retrieval time.",
      "Designed and built the complete Client Dashboard module, comprising 8+ screens, in the MeasurePM Flutter application using BLoC state management.",
      "Performed API testing in Postman, covering validation, error handling, and edge cases; participated in Git-based code reviews in an agile team.",
    ],
    outcomes: [
      { value: "5+", label: "REST APIs developed for the client portal" },
      { value: "~20%", label: "reduction in report data load time" },
      { value: "8+", label: "screens in the Client Dashboard module" },
    ],
    learnings: [
      "API contracts and predictable error handling are important for dependable client applications.",
      "Database-side improvements can make a visible difference to end-user reporting workflows.",
      "Using BLoC helped structure UI state and separate presentation from application logic.",
    ],
    note: "The company name and role follow the wording in my resume. The product is referred to as MeasurePM.",
  },
  {
    slug: "healthline-plus",
    number: "03",
    title: "HealthLine+",
    category: "FULL-STACK WEB APPLICATION",
    year: "PROJECT",
    summary: "A health management platform with patient, doctor, and admin dashboards, appointment scheduling, and role-based access.",
    description: "A full-stack application built with React, Node.js, Express, MongoDB, and supporting services.",
    stack: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Stripe API"],
    featured: true,
    status: "Personal project",
    role: "Full-stack developer",
    overview: "HealthLine+ is a customer-facing health management web application. It brings patient, doctor, and admin workflows into one platform, with appointment booking and scheduling supported by REST APIs.",
    challenge: "The application needed to support multiple user roles, protect sensitive application routes, and connect appointment workflows with payment and confirmation flows.",
    approach: [
      "Built patient, doctor, and admin dashboards with 10+ REST API endpoints for appointment booking and scheduling.",
      "Secured 6 protected routes with JWT authentication and role-based access control.",
      "Integrated Stripe payments in test mode and automated confirmation emails with Nodemailer.",
      "Developed 12 responsive React components and pages for mobile and desktop, then deployed the application to the cloud.",
    ],
    outcomes: [
      { value: "10+", label: "REST API endpoints" },
      { value: "6", label: "protected routes with JWT and role-based access" },
      { value: "12", label: "responsive React components and pages" },
    ],
    learnings: [
      "Role-based access needs to be considered throughout the application, not only at the UI layer.",
      "Payment integrations should be tested independently before handling live transactions.",
      "A consistent responsive component system helps keep dashboards usable across screen sizes.",
    ],
    note: "Stripe was integrated in test mode, as described in my resume.",
  },
  {
    slug: "maaasign",
    number: "04",
    title: "MaaaSign",
    category: "ACCESSIBILITY · MOBILE & GENERATIVE AI",
    year: "PROJECT",
    summary: "An Indian Sign Language learning app with interactive modules, quizzes, learner progress tracking, and a RAG chatbot.",
    description: "A cross-platform learning application for deaf and hard-of-hearing users.",
    stack: ["Flutter", "FastAPI", "Python", "MongoDB", "LangChain", "FAISS", "Hugging Face"],
    featured: true,
    status: "Personal project",
    role: "Application developer",
    overview: "MaaaSign is an Indian Sign Language learning application built for deaf and hard-of-hearing users. The project combines mobile learning experiences with a retrieval-augmented chatbot intended to help users find answers to learning-related questions.",
    challenge: "The application needed to make learning content interactive while also providing a way for users to ask questions and keep track of progress across learning activities.",
    approach: [
      "Built a cross-platform learning app and introduced it to 50+ students.",
      "Developed a RAG chatbot using LangChain, Hugging Face embeddings, and FAISS to answer user queries.",
      "Created 10+ interactive modules and quizzes to support structured learning.",
      "Implemented FastAPI endpoints and MongoDB persistence to collect and track learner progress.",
    ],
    outcomes: [
      { value: "50+", label: "students introduced to the application" },
      { value: "10+", label: "interactive learning modules and quizzes" },
      { value: "RAG", label: "chatbot built with LangChain, embeddings, and FAISS" },
    ],
    learnings: [
      "Accessibility and ease of use should shape the learning experience from the beginning.",
      "Retrieval quality and the source material matter when building a useful question-answering experience.",
      "Progress tracking connects isolated learning activities into a more coherent product experience.",
    ],
  },
  {
    slug: "english-to-isl-gloss",
    number: "05",
    title: "English-to-ISL Gloss Generation",
    category: "APPLIED AI · NLP RESEARCH",
    year: "2024",
    summary: "A Python data pipeline and Transformer fine-tuning workflow for English-to-Indian Sign Language gloss generation.",
    description: "Work completed during a Software Engineer internship at the Centre of Excellence – Artificial Intelligence, JIIT Noida.",
    stack: ["Python", "T5", "mBART-50", "Transformers", "RLHF", "NLP"],
    featured: true,
    status: "Internship research case study",
    role: "Software Engineer Intern",
    overview: "At the Centre of Excellence – Artificial Intelligence at JIIT Noida, I worked on an English-to-Indian Sign Language gloss generation workflow. The work covered preparing a training dataset, fine-tuning Transformer models, and incorporating human feedback into the training process.",
    challenge: "The model workflow depended on transforming sentence data into a consistent gloss dataset and improving the linguistic correctness of generated sequences.",
    approach: [
      "Built a Python data pipeline that converted 13,000+ sentences into an English-to-ISL gloss training dataset.",
      "Fine-tuned T5 and mBART-50 Transformer models for ISL gloss generation.",
      "Integrated Reinforcement Learning from Human Feedback (RLHF) into training to improve linguistic correctness.",
    ],
    outcomes: [
      { value: "13,000+", label: "sentences processed into a training dataset" },
      { value: "85%", label: "translation accuracy reported for the work" },
      { value: "2", label: "Transformer model families fine-tuned: T5 and mBART-50" },
    ],
    learnings: [
      "Dataset preparation is a major part of an NLP workflow and has a direct impact on training quality.",
      "Human feedback can provide a useful signal for improving linguistic quality beyond automated metrics.",
      "Language technology for accessibility requires evaluation that considers meaning and usability, not only model output format.",
    ],
    note: "This case study describes my internship work and the results stated in my resume; it is not a claim that the model is a production translation system.",
  },
  {
    slug: "ai-image-forensics",
    number: "06",
    title: "AI Image Forgery Detection",
    category: "CURRENT RESEARCH INTEREST · MULTIMEDIA FORENSICS",
    year: "ONGOING",
    summary: "An ongoing research direction around image-level detection of manipulated and AI-generated imagery.",
    description: "A research-interest overview, separate from completed internship projects and published work.",
    stack: ["Computer Vision", "Deep Learning", "Vision Transformers", "Image Forensics"],
    featured: false,
    status: "Ongoing research interest",
    role: "Research focus",
    overview: "This is a current research interest in AI-based image forgery detection and multimedia forensics. The focus is on image-level analysis: distinguishing authentic images from manipulated or AI-generated images, with attention to robustness across datasets and generation methods.",
    challenge: "A central challenge in image forensics is generalisation. A detector that performs well on familiar datasets may behave differently when the image source, editing process, or generative model changes.",
    approach: [
      "Reviewing recent research on AI-generated image detection and image manipulation detection.",
      "Studying transformer-based visual representations and parameter-efficient adaptation methods.",
      "Comparing spatial, frequency-domain, and feature-fusion approaches for image authenticity analysis.",
      "Examining image-level classification alongside methods that localise manipulated regions.",
    ],
    outcomes: [],
    learnings: [
      "Dataset design and evaluation protocols are central to assessing generalisation.",
      "Different visual representations may capture complementary authenticity cues.",
      "Forensic tools should aim to provide interpretable evidence rather than only a binary prediction.",
    ],
    note: "This page describes an ongoing research interest. It does not claim a completed model, experimental result, or publication.",
  },
];

export const experience = [
  {
    company: "Ciena India Private Limited",
    role: "QA Automation Intern",
    period: "Jun 2026 – Aug 2026",
    location: "Gurugram, India",
    summary: "Worked on Python-based automation and software validation for network devices.",
    highlights: [
      "Built a Python (Flask) dashboard to monitor upgrade and reboot time across 9 network devices by software release.",
      "Developed RTFD and RTUC timing automation, reducing measurement time by about 25% (180 seconds to 130–140 seconds).",
      "Automated DUT and IXIA usage counting across 400–500 test scripts in about 5 seconds.",
      "Debugged test automation scripts and contributed through agile sprints, Git, Bitbucket, pull requests, and code reviews.",
    ],
    tags: ["Python", "Flask", "Test Automation", "Network Testing"],
    project: "/projects/network-test-automation",
  },
  {
    company: "Measure Practice Management (MeasurePM)",
    role: "Software Developer Intern",
    period: "Jan 2026 – Jun 2026",
    location: "India",
    summary: "Contributed to client-portal APIs and the MeasurePM Flutter mobile application.",
    highlights: [
      "Developed 5+ REST APIs using ASP.NET Core and C#, including secure login and authentication.",
      "Reduced report data load time by about 20% by optimising SQL Server stored procedures.",
      "Designed and built the Client Dashboard module with 8+ screens using Flutter and BLoC.",
      "Tested API validation, error handling, and edge cases in Postman; participated in Git-based code reviews.",
    ],
    tags: ["C#", "ASP.NET Core", "SQL Server", "Flutter", "BLoC"],
    project: "/projects/measurepm-platform",
  },
  {
    company: "Centre of Excellence – Artificial Intelligence, JIIT Noida",
    role: "Software Engineer Intern",
    period: "Jun 2024 – Jul 2024",
    location: "Noida, India",
    summary: "Worked on an English-to-Indian Sign Language gloss-generation pipeline using Python and Transformer models.",
    highlights: [
      "Prepared a training dataset from 13,000+ sentences using a Python data pipeline.",
      "Fine-tuned T5 and mBART-50 for ISL gloss generation, achieving 85% translation accuracy.",
      "Integrated RLHF into training to improve linguistic correctness.",
    ],
    tags: ["Python", "Transformers", "NLP", "RLHF"],
    project: "/projects/english-to-isl-gloss",
  },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    items: ["Python", "C#", "JavaScript", "C++", "SQL"],
  },
  {
    title: "Web & Mobile",
    items: ["React.js", "Node.js", "Express.js", "Flutter", "BLoC"],
  },
  {
    title: "Backend, APIs & Databases",
    items: ["REST APIs", "ASP.NET Core (.NET)", "FastAPI", "Flask", "JWT Authentication", "SQL Server", "MongoDB"],
  },
  {
    title: "Generative AI",
    items: ["LLMs", "RAG", "LangChain", "Hugging Face", "FAISS", "Transformers"],
  },
  {
    title: "Tools & Engineering Practices",
    items: ["Git", "Bitbucket", "Postman", "API Testing", "Test Automation", "Code Review", "Agile", "SDLC"],
  },
];

export const publications = [
  {
    title: "Enhancing English-to-ISL Gloss Translation with RLHF-Based Transformer Model",
    venue: "IEEE IC3",
    year: "2025",
    detail: "Co-author",
  },
  {
    title: "Effective Approach for Computer Programming Text-Book Content Translation to Hindi Language",
    venue: "IEEE ICI",
    year: "2023",
    detail: "Co-author",
  },
];

export const leadership = {
  role: "Head of Design, Social Media Marketing Team",
  organisation: "Jaypee Institute of Information Technology, Noida",
  period: "Dec 2023 – Dec 2024",
  description: "Led a team of 5 designers for the institute’s official social media, helping maintain consistent branding across communications.",
};

export const education = {
  institution: "Jaypee Institute of Information Technology (JIIT), Noida",
  degree: "Dual Degree: Bachelor of Technology + Master of Technology, Computer Science and Engineering",
  period: "2021 – 2026",
  score: "CGPA 8.13 / 10",
};
