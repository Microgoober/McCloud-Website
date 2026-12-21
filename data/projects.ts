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
    posterSrc: "/McCloud-Website/projects/bvb/bvb-poster.png",
    posterAlt:
      "BVB-System project poster: problem definition, research and analysis, proposed solutions, applications, and specifications.",
    repos: [
      {
        label: "GitHub",
        url: "https://github.com/Microgoober/SLP-BVB",
      },
      {
        label: "GitLab",
        url: "https://gitlab.com/Microgoober/slp",
      },
    ],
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
    ],
  },
  {
    slug: "brogue",
    name: "BRogue",
    tagline: "A modern take on the 1980 classic dungeon crawler — built in Godot.",
    status: "Released — April 2025",
    overview: [
      "BRogue is a single-player, turn-based roguelike dungeon crawler built in Godot as a loose homage to Rogue (1980). Rather than a 1:1 recreation, it's our own take on the formula: procedurally generated floors, a dynamic item and inventory system, and a roster of distinct enemies — including a multi-phase dragon boss. The goal is simple: get as deep into the dungeon as you can, gather gold, and stay alive.",
      "Built with a four-person team, the project was split by system: combat and turn order, map generation and spawns, items and inventory, and enemies. My role was enemy design — three cave-biome enemy types, five ice-biome types (including the ranged skeleton mage and a sleepy-then-enraged polar bear), and the boss.",
    ],
    pillars: [
      {
        title: "Enemy design",
        description:
          "Three cave enemies, five ice-biome enemies, and a complex boss — each with a unique ability, from fast-moving bats to the dragon's telegraphed fire breath.",
      },
      {
        title: "State-machine logic",
        description:
          "Every enemy runs on a finite state machine — a dragon that winds up, breathes fire, then cools down; a polar bear that's passive until provoked.",
      },
      {
        title: "Team-built in Godot",
        description:
          "A four-person collaboration: shared Godot project, Git workflow, weekly syncs, and one itch.io release for Windows and Linux.",
      },
    ],
    playUrl: "https://bobbysensei.itch.io/brogue",
    repos: [
      {
        label: "GitHub",
        url: "https://github.com/ericholtz/Brogue",
      },
    ],
    docs: [
      {
        title: "Postmortem",
        description:
          "Personal write-up: the enemy work, what went wrong, and what I'd do differently.",
        href: "/projects/brogue/BRogue-Postmortem.docx",
        format: "DOCX",
      },
      {
        title: "Software Presentation",
        description:
          "The team's slide deck — overview, combat rolls, and everyone's contributions.",
        href: "/projects/brogue/BRogue-Software-Presentation.pptx",
        format: "PPTX",
      },
    ],
  },
  {
    slug: "cs437-mnist-clustering",
    name: "MNIST Digit Clustering",
    tagline:
      "CS 437 final project — clustering handwritten digits with a dozen scikit-learn algorithms.",
    status: "Completed — Spring 2025",
    overview: [
      "A three-person Kaggle competition entry for the MNIST Digit Recognizer. Given a 28×28 grayscale image of a handwritten digit — flattened into 784 pixel-brightness values — the task is to predict which of the ten digits (0–9) it is. Instead of a supervised classifier, our team took a clustering approach: any digit can be grouped into one of ten categories, so we treated the problem as 'partition the data into ten clusters and see how well those clusters line up with the true labels.'",
      "We compared three clustering families — K-Means, Spectral, and Agglomerative — and used PCA for dimensionality reduction to speed up the models. Adjusted Rand Index (ARI) was our comparison metric. Spectral clustering won at ARI 0.476, ahead of Agglomerative (0.454) and K-Means (0.319). On Kaggle, that translated to 64.635% accuracy against a 10% random-guess baseline — a leaderboard spot around #1306.",
      "The main takeaway was that clustering is a workable but limited approach to this problem. The top leaderboard entries were deep-learning models (TensorFlow), which weren't covered in the class — so the final slides include a 'Possible Improvements' section pointing at that direction.",
    ],
    pillars: [
      {
        title: "Clustering, not classification",
        description:
          "Treated digit recognition as a ten-cluster partitioning problem rather than a supervised classification task, and compared K-Means, Spectral, and Agglomerative methods head-to-head.",
      },
      {
        title: "ARI-driven comparison",
        description:
          "Used the Adjusted Rand Index to score each clustering method against known labels — Spectral won at 0.476, with the full comparison documented in the final slides.",
      },
      {
        title: "Sanity-checked across a dozen algorithms",
        description:
          "Benchmarked MiniBatchKMeans, Affinity Propagation, MeanShift, Ward, DBSCAN, HDBSCAN, OPTICS, BIRCH, and Gaussian Mixture on synthetic datasets to see which algorithms behaved well on different cluster shapes.",
      },
    ],
    posterSrc: "/McCloud-Website/projects/cs437-mnist/clustering-comparison.png",
    posterAlt:
      "Grid comparing twelve clustering algorithms across six synthetic datasets — MiniBatchKMeans, Affinity Propagation, MeanShift, Spectral Clustering, Ward, Agglomerative Clustering, DBSCAN, HDBSCAN, OPTICS, BIRCH, and Gaussian Mixture.",
    links: [
      {
        label: "Kaggle Competition",
        url: "https://www.kaggle.com/competitions/digit-recognizer/overview",
      },
      {
        label: "scikit-learn Docs",
        url: "https://scikit-learn.org/stable/index.html",
      },
    ],
    repos: [
      {
        label: "GitHub",
        url: "https://github.com/AlexanderTCSE/CS437Final",
      },
    ],
    docs: [
      {
        title: "Final Slides",
        description:
          "The team's final presentation — problem framing, clustering strategy, ARI results, Kaggle score, and possible improvements.",
        href: "/projects/cs437-mnist/CS437-Final-Slides.pdf",
        format: "PDF",
      },
    ],
  },
];

/** Convenience lookup used by the [slug] page. */
export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return projects.find((p) => p.slug === slug);
}