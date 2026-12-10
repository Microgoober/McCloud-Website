// data/projects.ts
import type { ProjectDetail } from "@/lib/types";

export const projects: ProjectDetail[] = [
  {
    slug: "bvb-system",
    name: "BVB-System",
    tagline: "Budget it, Visualize it, Break it down.",
    status: "Completed — May 2024",
    overview: [
      "BVB-System is a Python-based personal finance tool built as a Clark College service-learning project. It ingests a spreadsheet of past transactions, organizes money into categories, buckets, and pools, and turns the numbers into visualizations so users can actually see where their money is going.",
      "The project was driven by a simple observation: most budgeting tools are either too technical to start with or too shallow to plan with, and almost none make your money visually legible. BVB-System was built to close that gap — start simple, and let the depth grow as the user does.",
    ],
    pillars: [
      {
        title: "Budget it",
        description:
          "Simple questions and options to understand the process of finances — adding to, removing from, and organizing your money.",
      },
      {
        title: "Visualize it",
        description:
          "Work with your data from different viewpoints: data tables, pie charts, and graphs, not just plain numbers.",
      },
      {
        title: "Break it down",
        description:
          "Step back for an overall view of your investments and finances, and build plans going forward.",
      },
    ],
    posterSrc: "/projects/bvb/bvb-poster.png",
    posterAlt:
      "BVB-System project poster: problem definition, research and analysis, proposed solutions, applications, and specifications.",
    repoUrl: "https://gitlab.com/Microgoober/slp",
    docs: [
      {
        title: "Demo Document",
        description:
          "Start here — what the three project files are and how to run the demo.",
        href: "/projects/bvb/BVB-Demo-Document.docx",
        format: "DOCX",
      },
      {
        title: "Technical Document",
        description:
          "Full write-up: objectives, research, solutions, specifications, and lessons learned.",
        href: "/projects/bvb/BVB-Technical-Document.docx",
        format: "DOCX",
      },
      {
        title: "Midterm Status Report",
        description:
          "Process and progress report, including the state-machine redesign and future roadmap.",
        href: "/projects/bvb/BVB-Midterm-Status-Report.docx",
        format: "DOCX",
      },
      {
        title: "Project Proposal",
        description:
          "The original proposal and milestone plan for the project.",
        href: "/projects/bvb/BVB-Project-Proposal.docx",
        format: "DOCX",
      },
      {
        title: "Demo Dataset",
        description:
          "The demo spreadsheet (SLP_Data 3.0) used to run the system.",
        href: "/projects/bvb/SLP_Data_3.0.xlsx",
        format: "XLSX",
      },
    ],
  },
];

/** Convenience lookup used by the [slug] page. */
export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return projects.find((p) => p.slug === slug);
}