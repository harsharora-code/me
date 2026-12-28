import { Icons } from "@/components/icons";
import { color } from "framer-motion";
import { url } from "inspector";
import { HomeIcon,  FileText, icons, Icon } from "lucide-react";
import { title } from "process";
import { text } from "stream/consumers";

export const DATA = {
  name: "Harsh Arora",
  initials: "HA",
  url: "https://harsh-code.vercel.app/",
  location: "Chennai, India",
  locationLink: "https://www.google.com/maps/place/chennai",
  description:
    "learning and building",
  summary:
    "Contributor in Full Stack Development, Build Scalable APIs, distributed systems and real world projects.",
  avatarUrl: "/harsh-new.jpeg",
  availability: {
       status: "Available",
      text : "Open to new freelance projects and collaborations",
      color: "green",
      link: "mailto:harshpunyani24@gmail.com",
      },
  skills: [
    {
      category: "Languages",
      items: ["JavaScript", "TypeScript", "Go", "Java"],
    },
    {
      category: "Web Development",
      items: ["React", "Next.js", "Express.js", "Bun.js", "Node.js", "WebSockets", "Prisma"],
    },
    {
      category: "Databases & Cloud",
      items: ["PostgreSQL", "MongoDB", "Redis", "Docker", "Kubernetes", "AWS", "Nginx", "CI/CD"],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "https://drive.google.com/file/d/1C4Vt4w4vVT14D9VgLuZS9gAZ2_0QADsG/view?usp=sharing", icon: FileText, label: "Resume" },
    
  ],
  contact: {
    email: "hello@example.com",
    tel: "+91-9079388017",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/harsharora-code",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/harsharora-in",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/Harsh_Arora29",
        icon: Icons.x,

        navbar: true,
      },
      leetcode: {
        name: "LeetCode",
        url: "https://leetcode.com/ha5124",
        icon: Icons.Leetcode,
        navbar: true,
      },
 email: {
  name: "Send Email",
  url: "mailto:harshpunyani24@gmail.com",
  icon: Icons.email,
  navbar: true,
},


    },
  },

  openSource: [
    {
      name: "Google ADK-Go (Agent Development Kit)",
      repository: "google/adk-go",
      author: "harsharora-code",
      href: "https://github.com/google/adk-go",
      logoUrl: "/google.svg",
      description: "Go · Agent Runtimes, Stability & Security",
      pullRequestsHref:
        "https://github.com/google/adk-go/pulls?q=is%3Apr+is%3Amerged+author%3Aharsharora-code",
      pullRequests: [
        {
          number: 2322,
          title: "Skip nil parts in response events and input blob extraction",
        },
        {
          number: 2394,
          title: "Skip nil parts when converting events for Vertex AI storage",
        },
        {
          number: 2571,
          title: "Redact raw run errors in failed task status by default",
        },
        {
          number: 2496,
          title: "use configured UUID provider for A2A message ID",  
        },
      ],
    },
  ],
  work: [
   
  ],
  education: [
    
    {
      school: "SRM Institute of Science and Technology",
      href: "https://srmist.edu.in",
      degree: "Bachelor's Degree of Computer Science",
      logoUrl: "/srmist-logo.png",
      start: "2023",
      end: "2027",
    },
    {
      school: "Vivekanand Memorial Public School",
      href: "https://vmpsschool.com",
      degree: "High School",
      logoUrl: "/vmps.jpeg",
      start: "2018",
      end: "2022",
    },
  ],
  projects: [
    {
      title: "NexCode",
      href: "https://nexcode-run.vercel.app",
      dates: "Sep-2026",
      active: true,
      description: [
        "Real-time results - pushed the instant they're ready, instead of polling.",
        "Safe execution - every submission runs in a locked-down sandbox.",
        "Queue-based & horizontally scalable, stateless workers pull jobs and scale by workers.",
      ],
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "Bun",
        "WebSocket",
        "AWS",
        "Docker"
      ],
      links: [
        {
          type: "Website",
          href: "https://nexcode-run.vercel.app",
          icon: <Icons.globe className="size-3"/>,

        },
        {
          type: "Source",
          href: "https://github.com/harsharora-code/leetcode-work",
          icon: <Icons.github className="size-3" />,
        }
      ],
      image: "/nexcode-new.png",
      video: "null"

    },
    {
      title: "Drawio",
      href: "null",
      dates: "Jan-2026",
      active: true,
      description: "Architected a real-time collaborative Whiteboard - allowing multiple users to sketch and draw together with live update.",
      technologies: [
        "Next.js",
        "typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Docker"
      ],
      links: [
        {
          type: "Developing",
          href: "null",
          icon: <Icons.globe className="size-3"/>,

        },
        {
          type: "Source",
          href: "https://github.com/harsharora-code/draw",
          icon: <Icons.github className="size-3" />,
        }
      ],
      image: "/draw.jpeg",
      video: "null"

    },
    {
      title: "Payn",
      href: "null",
      dates: "Sep-2025",
      active: true,
      description:
        "Developed a Paytm-like wallet app that allows to add-money and P2P Payments with secure user authentication",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Working",
          href: "null",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/harsharora-code/Payn",
          icon: <Icons.github className="size-3"/>,
        }
      ],
      image: "/payn.png",
      video:
        "null",
    },
    {
      title: "Second Brain",
      href: "null",
      dates: "Sep-2025",
      active: true,
      description:
        "Designed a Information center that allow users to organize and manage articles, documents, and media seamlessly.",
      technologies: [
        "React.js",
        "Typescript",
        "MongoDB",
        "TailwindCSS",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/harsharora-code/second-Brain",
          icon: <Icons.github className="size-3" />,
        },

      ],
      image: '/s-brain.png',
      video: "null",
      
    
    },
   
    {
      title: "Float Chat",
      href: "null",
      dates: "April 2023 - March 2024",
      active: true,
      description:
        "Developed an AI-powered chatbot and interactive dashboard to simplify querying, analyzing, and visualizing ARGO ocean data using LLMs, RAG, SQL, and geospatial analytics.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Source",
          href: "null",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/floatchat.png",
      video:
        "null",
    },
  ],
  hackathons: [
    {
      title: "Smart India Hackathon",
      dates: "September 15th - 19th, 2025",
      location: "Chennai, India",
      description:
        "Developed an AI-powered chatbot and interactive dashboard to simplify querying, analyzing, and visualizing ARGO ocean data using LLMs, RAG, SQL, and geospatial analytics.",
      image:
        "https://i0.wp.com/opportunitycell.com/wp-content/uploads/2022/03/SIH2.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [
         {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/harsharora-code/ChatBot-UI",
        },
      ],
    },
   
    {
      title: "Amazon HackOn Season 5",
      dates: "June 1st - 15th, 2025",
      location: "Remote",
      description:
        "Developed a movie recommendation platform that suggests personalized films to users across multiple streaming services.",
      icon: "public",
      image:
        "/hack-on.jpg",
      links: [],
    },
    
  ],
} as const;
