export const PROFILE = {
  name: "Tinotenda Hove",
  role: {
    developer: "Senior Fullstack Engineer",
    designer: "Product Designer"
  },
  bio: {
    developer: "I build accessible, pixel-perfect, and performant web applications. Passionate about React ecosystem and modern frontend architecture.",
    designer: "I craft intuitive and beautiful user experiences. Focusing on micro-interactions and clean, functional design systems."
  },
  avatar: "/Ellipse 322.png",
  email: "hellocooperations@gmail.com",
  socials: {
    github: "https://github.com/Hello007-wq",
    linkedin: "https://linkedin.com/tinotendahove",
    // twitter: "https://twitter.com",
    // dribbble: "https://dribbble.com"
  }
}

export const COMPANY = {
  name: "Hello Co-Operations",
  description: "Provides modern technology solutions including software development, digital platforms, and tech consulting.",
  logo: "/Hello Co-Op Logo.jpeg",
  about: "At Hello Co-Operations, we believe in the power of technology to transform businesses. Our team of experts delivers cutting-edge software solutions tailored to your unique needs.",
  services: [
    "Custom Software Development",
    "Digital Transformation Strategy",
    "Cloud Infrastructure & DevOps",
    "UI/UX Design & Prototyping"
  ]
}

export type Project = {
  id: string
  title: string
  description: string
  tags: string[]
  category: "developer" | "designer"
  image: string
  links: {
    demo?: string
    repo?: string
  }
}

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "E-Commerce Website",
    description: "A comprehensive website that allows online shopping, featuring real-time analytics and inventory management.",
    tags: ["React", "TypeScript", "Tailwind", "Vite"],
    category: "developer",
    image: "/kwamefashion.png",
    links: { repo: "#", demo: "#" }
  },
  {
    id: "2",
    title: "Tech Mobile App",
    description: "Secure and intuitive mobile ranking application interface design focused on user trust and ease of use.",
    tags: ["Figma", "Mobile Design", "Prototyping"],
    category: "designer",
    image: "/Rankrise Image.png",
    links: { demo: "#" }
  },
  {
    id: "3",
    title: "Forex Education App",
    description: "Scalable and simple react native frontend android app, that teaches newbies about the basics of forex. It comes with a quiz section.",
    tags: ["TypeScript", "Tailwind CSS", "Lucide"],
    category: "developer",
    image: "/foxerly.png",
    links: { repo: "#", demo: "#" }
  },
  {
    id: "4",
    title: "Custom Brand Design",
    description: "Complete brand design including logo, typography system that resonates well with basketball.",
    tags: ["Colors", "Typography", "Illustrator"],
    category: "designer",
    image: "/Basketball design.png",
    links: { demo: "#" }
  },
  {
    id: "5",
    title: "Health Assistant Mobile",
    description: "React Native application that helps users deal with firsthand diseases without going the need to go to see a specialist.",
    tags: ["Expo CLI", "Google", "Native Android"],
    category: "developer",
    image: "/health aid app.png",
    links: { repo: "#", demo: "#" }
  },
  {
    id: "6",
    title: "Custom Calender Design",
    description: "Customized design for a calender for the year 2025. With simple looking UI yet vividly potraying art at its full capacity.",
    tags: ["UI Design", "Framer", "Typography"],
    category: "designer",
    image: "/custom calender.png",
    links: { demo: "#" }
  },
  {
    id: "7",
    title: "Custom Native App",
    description: "Futuristic native mobile app for tracking the progress of the shows an individual has watched.",
    tags: ["Native Expo", "Futuristic", "Simple UI"],
    category: "developer",
    image: "/anime trackr.png",
    links: { repo: "#", demo: "#" }
  },
  {
    id: "8",
    title: "Web App Design",
    description: "Modern website design with cool vibrant colors. Designed with a clear pattern of aestheticity",
    tags: ["UI/UX", "Web Design", "Simple UI"],
    category: "designer",
    image: "/batanabycleo.png",
    links: { demo: "#" }
  }
]

export const SKILLS = {
  developer: [
    { name: "React.js", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "JavaScript", level: 80 },
    { name: "Supabase", level: 75 },
    { name: "Mongo DB", level: 70 },
    { name: "React Native", level: 80 },
    { name: "Expo CLI", level: 70 }
  ],
  designer: [
    { name: "Figma", level: 95 },
    { name: "Adobe Photoshop", level: 80 },
    { name: "Adobe Illustrator", level: 75 },
    { name: "Prototyping", level: 85 },
    { name: "Blender", level: 70 },
    { name: "Adobe XD", level: 80 }
  ]
}

export const EXPERIENCE = [
  {
    id: 1,
    role: "Senior Frontend Engineer",
    company: "Tech Giant Corp",
    period: "2021 - Present",
    description: "Leading the frontend team in migrating legacy monolith to micro-frontends. Improved performance by 40%."
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "StartUp Inc",
    period: "2018 - 2021",
    description: "Built and shipped 3 major products from scratch. Managed deployment pipelines and database architecture."
  }
]

export const CASE_STUDIES = [
  {
    id: 1,
    title: "Redesigning the Checkout Flow",
    client: "E-Shop Ltd",
    outcome: "Increased conversion rate by 15% through simplified steps and clearer visual hierarchy."
  },
  {
    id: 2,
    title: "Healthcare App Accessibility",
    client: "MediCare",
    outcome: "Achieved WCAG AA compliance and improved user satisfaction score by 25 points."
  }
]
