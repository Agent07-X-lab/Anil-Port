export const profile = {
  name: "Anil Kumar Sahu",
  role: "Cybersecurity & Full-Stack Developer",
  availability: "Available for opportunities",
  location: "Bhubaneswar, Odisha, India",
  email: "sahuanil4908@gmail.com",
  phone: "+91 9574757357",
  github: "https://github.com/Agent07-X-lab",
  linkedin: "https://www.linkedin.com/in/anil-sahu-476001361/",
  resumeUrl: "/projects/anil_kumar_sahu.pdf",
  resumeFileName: "anil_kumar_sahu.pdf",
  avatar: "/anil-avatar.png",
  formspreeEndpoint: "https://formspree.io/f/xwpbojaj",
};

export const myProjects = [
  {
    id: 1,
    title: "Anonymous Hacker Chat Terminal",
    description: "Real-Time Anonymous WebSocket Chat",
    subDescription: [
      "Built a fully anonymous real-time chat app over Socket.io WebSockets, supporting concurrent sessions with sub-100ms message delivery and zero persistent user-data storage.",
      "Designed with privacy-first session handling and an authentic terminal-inspired real-time messaging workflow.",
    ],
    href: "https://chat-app-frontend-gamma-seven.vercel.app/",
    github: "https://github.com/Agent07-Xlab/anonymous-chat-realtime",
    image: "/projects/project1.png",
    tags: [
      { id: 1, name: "Node.js", path: "/assets/logos/nodejs.svg" },
      { id: 2, name: "Express.js", path: "/assets/logos/express.svg" },
      { id: 3, name: "Socket.io", path: "" },
      { id: 4, name: "HTML5", path: "/assets/logos/html5.svg" },
    ],
  },
  {
    id: 2,
    title: "Lofi Music Web Application",
    description: "Ambient Audio & Focus Platform",
    subDescription: [
      "Developed a high-fidelity music platform with dynamic ambient-environment controls and real-time theme switching, optimising UX for productivity-focused use cases.",
      "Built with responsive Web Audio API controls and smooth layered soundscapes.",
    ],
    href: "https://lofi-wine.vercel.app/",
    github: "https://github.com/Agent07-X-lab/Lofi",
    image: "/projects/project2.png",
    tags: [
      { id: 1, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "HTML5", path: "/assets/logos/html5.svg" },
      { id: 3, name: "Web Audio API", path: "" },
    ],
  },
  {
    id: 3,
    title: "Dentflow AI",
    description: "Intelligent Dental SaaS Platform",
    subDescription: [
      "Intelligent dental appointment & patient management system with a conversational AI voice agent, seamless 3-step booking, Clerk-powered auth & payments, real-time admin dashboard, and automated email workflows.",
    ],
    href: "",
    github: "https://github.com/Agent07-X-lab/dentflow-ai",
    image: "/projects/project3.png",
    tags: [
      { id: 1, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 2, name: "React", path: "/assets/logos/react.svg" },
      { id: 3, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "Clerk", path: "" },
    ],
  },
  {
    id: 4,
    title: "Real-time Object Detection",
    description: "YOLOv8 Computer Vision Web App",
    subDescription: [
      "Web application leveraging YOLOv8 deep learning architecture to detect and classify objects in real-time across images, videos, and live webcam feeds.",
    ],
    href: "",
    github: "https://github.com/Agent07-X-lab/Real-time-object-detection",
    image: "/projects/project4.png",
    tags: [
      { id: 1, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 2, name: "React", path: "/assets/logos/react.svg" },
      { id: 3, name: "YOLOv8", path: "" },
    ],
  },
];

export const mySocials = [
  {
    name: "GitHub",
    href: "https://github.com/Agent07-X-lab",
    icon: "/assets/logos/github.svg",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/anil-sahu-476001361/",
    icon: "/assets/socials/linkedIn.svg",
  },
];

export const experiences = [
  {
    title: "Cybersecurity Virtual Intern",
    job: "Deloitte Australia (Forage)",
    date: "October 2025",
    contents: [
      "Analysed multi-source log datasets to detect simulated threat indicators using structured SOC triage methodologies aligned with real-world analyst workflows.",
      "Classified threats via industry security frameworks, communicating risk clearly to technical and non-technical audiences.",
      "Completed all forensic investigation modules, reinforcing pattern-recognition skills critical to enterprise incident response.",
    ],
  },
  {
    title: "Cybersecurity Simulation Participant",
    job: "Tata (Forage)",
    date: "2025",
    contents: [
      "Executed threat analysis and vulnerability assessment exercises applying defense-in-depth principles to simulated enterprise network environments.",
      "Evaluated attack scenarios across identity & access management and network perimeter vectors, producing structured risk reports.",
      "Strengthened knowledge of network security fundamentals and OWASP-aligned web security practices.",
    ],
  },
  {
    title: "B.Tech — Computer Science & Engineering",
    job: "Parala Maharaja Engineering College · GPA: 8.2 / 10.0",
    date: "Aug 2024 – Jul 2028",
    contents: [
      "Undergraduate coursework focused on Data Structures, Algorithms, Computer Networks, Operating Systems, and Software Engineering.",
      "Active builder across cybersecurity simulations and production full-stack web applications.",
    ],
  },
  {
    title: "Higher Secondary Certificate (Science)",
    job: "Ramachandra Mardaraj Higher Secondary School, Odisha",
    date: "Higher Secondary",
    contents: [
      "Completed higher secondary education in Science with focus on Mathematics, Physics, and Computer fundamentals.",
    ],
  },
];

export const credentials = [
  {
    title: "Deloitte Cyber Simulation",
    subtitle: "Deloitte Australia · Forage",
    badge: "Cybersecurity",
    detail: "SOC triage, multi-source log analysis & forensic investigation.",
  },
  {
    title: "Tata Cybersecurity Simulation",
    subtitle: "Tata · Forage",
    badge: "Cybersecurity",
    detail: "Threat analysis, IAM assessment & OWASP defense-in-depth.",
  },
  {
    title: "8.2 / 10.0 Academic Standing",
    subtitle: "B.Tech CSE · PMEC (2024–2028)",
    badge: "Education",
    detail: "Computer Networks, OS, Data Structures & Software Engineering.",
  },
  {
    title: "25+ GitHub Repositories",
    subtitle: "Open Source & Personal Builds",
    badge: "Engineering",
    detail: "Full-stack React, Node.js, Socket.io & security tooling.",
  },
  {
    title: "Intro to Machine Learning",
    subtitle: "Verified Certification",
    badge: "ML",
    detail: "Supervised learning, evaluation & foundational ML workflows.",
  },
  {
    title: "Python for Web Data",
    subtitle: "Verified Certification",
    badge: "Python",
    detail: "Parsing, APIs, structured data extraction & automation.",
  },
  {
    title: "Managing ML Projects",
    subtitle: "Verified Certification",
    badge: "Engineering",
    detail: "Lifecycle scoping, iteration & model delivery practices.",
  },
  {
    title: "10+ Full-Stack & Security Apps",
    subtitle: "Production & R&D Builds",
    badge: "Portfolio",
    detail: "Sub-100ms WebSockets, AI SaaS & real-time computer vision.",
  },
];

