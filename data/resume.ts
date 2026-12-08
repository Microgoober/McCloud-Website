// data/resume.ts
import type { ResumeData } from "@/lib/types";

export const resume: ResumeData = {
  name: "Silas McCloud",
  contact: {
    location: "Vancouver, WA 98683, United States",
    phone: "(530) 270-9114",
    email: "silasmccloud@gmail.com",
  },
  profile: {
    summary:
      "Computer Science graduate with strong hands-on experience in software development, data analysis, and collaborative projects. Skilled in developing full-stack web applications, building custom web crawlers, processing website data, and implementing information retrieval systems. Experienced in data visualization, database management, and collaborative development workflows using tools such as GitHub, GitLab, and Docker. Proven technical problem solver with strong analytical thinking, adaptability, clear communication, and leadership skills developed through technical projects and professional instruction roles. Seeking opportunities to contribute technical skills, apply my background in software development and data analysis, and continue to grow as a software engineer.",
  },
  experience: [
    {
      role: "Home Housewares Department Lead",
      company: "Fred Meyer",
      location: "Vancouver, WA",
      dates: "March 2026 – Present",
      bullets: [
        "Process cash, credit, check transactions accurately at registers, maintaining a balanced cash drawer in accordance with store policies.",
        "Recognized by management for reliability, self motivation, and strong work ethic.",
        "Deliver friendly, efficient member service, assist shoppers with product selection, answer questions, and resolve concerns to ensure a positive shopping experience.",
        "Operate forklift and other equipment safely to manage inventory, stock shelves, and organize the Housewares department for optimal customer access.",
        "Provide clear instructions, delegate tasks, and coordinate daily department activities.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Custom Salt Solutions",
      location: "Spokane, WA",
      dates: "April 2025 – July 2026",
      bullets: [
        "Architected and implemented form infrastructure and five published form pages for the Frostline system, enabling scalable, plug-and-play development of future forms.",
        "Demonstrated technical leadership and coordination: organized team meetings with professors and stakeholders, maintained structured meeting notes, and tracked deliverables to keep the project on schedule.",
        "Applied professional development workflows, including code reviews, pull request validation, testing, and collaborative quality control.",
        "Recognized for dependability, clear communication, solutions-oriented mindset, adaptability, and a strong willingness to learn.",
      ],
    },
    {
      role: "Lead Teacher",
      company: "My Gym Vancouver Children's Fitness Center",
      location: "Vancouver, WA",
      dates: "July 2022 – July 2024",
      bullets: [
        "Delivered exceptional member service to families, building strong, trusting relationships with parents and children while proactively addressing their needs and resolving concerns.",
        "Managed administrative operations including billing, payment processing, and member account management, ensuring accuracy and timely resolution of inquiries.",
        "Led and trained a team of staff members on company procedures, customer & member interaction protocols, and service excellence standards.",
        "Designed weekly lesson plans (classes, camps, events) that increased engagement and participation.",
        "Standardized operational processes across multiple locations, improving equipment management.",
      ],
    },
    {
      role: "Soccer Referee",
      company: "Gold Country Soccer League",
      location: "Nevada County, California",
      dates: "August 2017 – November 2019",
      bullets: [
        "Maintained order in high-pressure, fast-paced environments. Resolved on-field disputes with clear, confident communication, de-escalating tense situations while maintaining control.",
        "Submitted accurate official game and player reports to league administrators, demonstrating attention to detail and reliability.",
        "Committed to ongoing professional development, staying current on rules and best practices through continuing education.",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Washington State University Vancouver",
      location: "Vancouver, WA",
      dates: "August 2024 – June 2026",
      note: "GPA: 3.5",
    },
    {
      degree: "Associate in Science",
      institution: "Clark College",
      location: "Vancouver, WA",
      dates: "August 2021 – June 2024",
      note: "GPA: 3.5",
    },
  ],
  projects: [
    {
      name: "BRogue",
      subtitle: "2D Dungeon Crawler — Group Project (WSUV)",
      description:
        "Developed enemy AI systems (pathfinding, ranged combat, finite state machines) for a 2D dungeon crawler. Collaborated using Git-based workflows and contributed to a public v1.0 release.",
    },
    {
      name: "BVB",
      subtitle: "Financial System — Associates Capstone (Clark College)",
      description:
        "Developed a financial analytics and budgeting system using Pandas, NumPy, and Matplotlib. Implemented expense breakdown and visualization features and presented the system in technical demonstrations.",
    },
    {
      name: "Project Power",
      subtitle: "Information Retrieval Project — Group Project (WSUV)",
      description:
        "Developed a full-stack Flask application that scraped, indexed, and ranked U.S. power production data using a custom crawler and TF-IDF/BM25 search engine. Built an interactive SVG heat map to visualize real-time search trends by state. Utilized Pandas, NumPy, and MongoDB for data processing and storage.",
    },
    {
      name: "Home Lab",
      subtitle: "Personal Project",
      description:
        "Maintained a multi-system home lab (Windows 10/11, Ubuntu Linux server) for development and testing. Configured Linux-based development environments, managed OS installations and updates, and supported remote and self-hosted workflows.",
    },
  ],
  programming: [
    "Python",
    "C",
    "SQL",
    "JSON",
    "C++",
    "Java",
    "JavaScript",
    "Bash",
    "HTML",
    "CSS",
    "Haskell",
    "TypeScript",
  ],
  tools: [
    "Asana",
    "Ubuntu",
    "Oracle VM",
    "GitHub",
    "Git Bash",
    "Raspberry Pi",
    "Docker",
    "Flask",
    "Django",
    "TypeScript",
    "JavaScript",
    "React Native & Web",
    "NumPy",
    "Pandas",
    "Matplotlib",
    "Jupyter Notebooks",
    "Scikit",
  ],
  coreSkills: [
    "Data Analysis",
    "Technical Problem Solving",
    "Collaboration",
    "Communication",
    "Leadership",
    "Adaptability",
    "Organization",
    "Innovation",
    "Code reviews",
    "Technical Documentation & Presentations",
    "Task Prioritization",
    "Continuous Learning",
  ],
  downloads: [
    {
      label: "Download PDF",
      href: "/Silas-McCloud-Resume.pdf",
      format: "PDF",
    },
    {
      label: "Download Word",
      href: "/Silas-McCloud-Resume.docx",
      format: "DOCX",
    },
  ],
};