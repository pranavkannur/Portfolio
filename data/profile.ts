export interface ProjectItem {
  id: string;
  name: string;
  fullTitle: string;
  impact: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  My_experience?: string;
}

export interface SkillGroup {
  category: "Frontend" | "Backend & Databases" | "Systems & DevOps";
  summary: string;
  items: string[];
}

export interface QuickPrompt {
  id: string;
  label: string;
  prompt: string;
}

export interface DeveloperProfile {
  isSampleData: boolean;
  name: string;
  fullName: string;
  handle: string;
  terminalPrompt: string;
  title: string;
  specialization: string;
  location: string;
  availability: string;
  headline: string;
  summary: string;
  bio: string;
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    resumePath: string;
  };
  introBullets: string[];
  education: {
    degree: string;
    institution: string;
    graduation: string;
    scores: string;
  };
  certifications: string[];
  achievements: string[];
  experienceStatus: {
    headline: string;
    notFoundTitle: string;
    notFoundDetail: string;
    readyTitle: string;
    readyDetail: string;
  };
  resumeSkillLayers: {
    category: string;
    items: string[];
  }[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  quickPrompts: QuickPrompt[];
}

/**
 * Single source of profile truth for the portfolio website.
 * Combines Pranav Rajendra Kannur's verified profile details with
 * project information pulled from his GitHub READMEs and live deployments.
 */
export const developerProfile: DeveloperProfile = {
  isSampleData: false,
  name: "Pranav",
  fullName: "Pranav Rajendra Kannur",
  handle: "pranavkannur",
  terminalPrompt: "pranav@portfolio:~$",
  title: "Full Stack Developer",
  specialization: "React, TypeScript, Node.js & Bun",
  location: "Satara, Maharashtra, India",
  availability: "Open to Opportunities · Satara, India",
  headline: "Full-stack web apps built to scale.",
  summary:
    "Full Stack Developer building end-to-end applications with React, TypeScript, Node.js, Bun, PostgreSQL, and MongoDB.",
  bio: "I'm Pranav Rajendra Kannur, a Full Stack Developer pursuing a Bachelor of Computer Applications (BCA- Online) at Manipal University Jaipur (Expected 2028). I design and deploy scalable web applications with React, TypeScript, Node.js, Bun, Express, PostgreSQL, and MongoDB—and also build Linux desktop and systems software in Rust, Kotlin, and Hyprland.",
  contact: {
    email: "kannurpranav67@gmail.com",
    phone: "+91 8767796760",
    github: "https://github.com/pranavkannur",
    linkedin: "https://linkedin.com/in/pranavkannur",
    resumePath: "/resume.pdf",
  },
  introBullets: [
    "Full Stack Developer · BCA at Manipal University Jaipur ('28)",
    "Built BetterAcco, Aura Chat, Delivery App, bino & CamLink",
    "React 19, TypeScript, Node.js, Bun, PostgreSQL & MongoDB",
    "Docker, Jenkins CI/CD, WebSockets, Rust/Kotlin & Arch Linux",
  ],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Manipal University Jaipur, India",
    graduation: "Expected 2028",
    scores: "Semester 1 SGPA: 9.05 / 10.0 | Semester 2 SGPA: 7.63 / 10.0",
  },
  certifications: [
    "Full Stack Web Development Program — PW Skills (HTML5, CSS3, JavaScript, React, Node.js, Express, Relational Databases)",
  ],
  achievements: [
    "Led technical study groups and programming workshops for 100+ peers covering foundational programming logic, data structures, and modular software design in C/C++.",
  ],
  experienceStatus: {
    headline:
      "404: Corporate Experience Not Found — 200 OK: Ready to Ship Production Code.",
    notFoundTitle: "404: Corporate Experience Not Found",
    notFoundDetail:
      "Currently pursuing my BCA (Expected 2028) at Manipal University Jaipur with no prior corporate job titles or internships listed yet—every skill is built directly by engineering and deploying real software.",
    readyTitle: "200 OK: Ready to Ship Production Code.",
    readyDetail:
      "Ready for day-one contribution across React, TypeScript, Node.js, Bun, PostgreSQL, MongoDB, Socket.io WebSockets, Docker Compose containers, Jenkins CI/CD, and Rust/Kotlin systems development.",
  },
  resumeSkillLayers: [
    {
      category: "Frontend",
      items: [
        "React.js (v19)",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "DaisyUI",
        "Material UI",
        "TanStack Query",
        "Zustand",
        "Leaflet",
        "next.js ",
      ],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Bun",
        "Express.js (v5)",
        "RESTful APIs",
        "Socket.io",
        "Zod",
        "JWT",
        "bcryptjs",
        "Razorpay (HMAC-SHA256)",
        "Python",
      ],
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MongoDB", "Prisma ORM", "Mongoose", "SQL"],
    },
    {
      category: "Systems, DevOps & Core",
      items: [
        "Docker",
        "Docker Compose",
        "Jenkins CI/CD",
        "AWS EC2",
        "Nginx",
        "Rust",
        "Kotlin",
        "Arch Linux / Hyprland",
        "Git & GitHub",
        "Linux / Bash / Zsh",
        "C/C++",
        "Data Structures & Algorithms",
      ],
    },
  ],
  skills: [
    {
      category: "Frontend",
      summary: "Responsive UIs, typed state management, and interactive mapping.",
      items: [
        "React.js (v19)",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "DaisyUI",
        "Material UI",
        "TanStack Query",
        "Zustand",
        "Leaflet",
      ],
    },
    {
      category: "Backend & Databases",
      summary: "RESTful APIs, real-time WebSockets, auth, and normalized schemas.",
      items: [
        "Node.js",
        "Bun",
        "Express.js (v5)",
        "RESTful APIs",
        "Socket.io",
        "Zod",
        "JWT",
        "bcryptjs",
        "PostgreSQL",
        "MongoDB",
        "Prisma ORM",
        "Mongoose",
      ],
    },
    {
      category: "Systems & DevOps",
      summary: "Containers, CI/CD pipelines, native Rust/Kotlin, and Linux.",
      items: [
        "Docker",
        "Docker Compose",
        "Jenkins CI/CD",
        "AWS EC2",
        "Nginx",
        "Rust",
        "Arch Linux",
        "Git & GitHub",
        "Linux / Bash",
        "C/C++",
        "DSA",
      ],
    },
  ],
  projects: [
    {
      id: "betteracco",
      name: "BetterAcco",
      fullTitle: "BetterAcco — Global Student Accommodation Platform",
      impact: "Full Stack · Live",
      shortDescription:
        "Global student accommodation search, comparison & partner portal",
      description:
        "Multi-criteria housing search and side-by-side comparison with interactive Leaflet transit maps, backed by an Express + Prisma PostgreSQL API for JWT auth, shortlists, room bookings, and partner listings.",
      highlights: [
        "Engineered multi-criteria search (city, university, budget, room type, lease duration, amenities) and a side-by-side property comparison tool with interactive Leaflet transit maps.",
        "Built an Express and Prisma (PostgreSQL) REST API supporting JWT authentication, user shortlists, room bookings, consultation leads, and a partner listing portal with graceful frontend fallback handling.",
      ],
      techStack: [
        "React",
        "Vite",
        "Express",
        "PostgreSQL",
        "Prisma ORM",
        "Tailwind CSS",
        "DaisyUI",
        "Material UI",
        "Leaflet",
      ],
      liveUrl: "https://better-acco-v3.vercel.app",
      My_experience:"This was a freelance project I did with another developer name Aman varma linkedin- https://www.linkedin.com/in/codebyamanv/, I only worked on frountend part of the project and Aman worked on backend part of the project. I was responsible for building the user interface, implementing the search and comparison features, and integrating the Leaflet maps for transit information. It was a great experience collaborating with Aman and learning from his expertise in backend development."

    },
    {
      id: "aura-chat",
      name: "Aura Chat",
      fullTitle: "Aura Chat — Real-Time MERN Messaging Application",
      impact: "MERN · Live",
      shortDescription:
        "Real-time bidirectional messaging platform deployed across Render & Netlify",
      description:
        "Full-stack real-time messaging platform powered by Socket.io bidirectional WebSockets and MongoDB/Mongoose for persistent chat history and instant delivery, with bcryptjs hashing, JWT auth, and CORS-configured REST APIs.",
      highlights: [
        "Built a full-stack real-time messaging platform powered by Socket.io bidirectional WebSockets and MongoDB/Mongoose for persistent chat history and instant message delivery.",
        "Implemented secure user registration and login using bcryptjs password hashing, JSON Web Tokens (JWT), and CORS-configured REST APIs deployed across Render and Netlify.",
      ],
      techStack: [
        "React",
        "Node.js",
        "Express 5",
        "MongoDB",
        "Mongoose",
        "Socket.io",
        "JWT",
        "bcryptjs",
      ],
      liveUrl: "https://aura-test1.netlify.app/",
      githubUrl: "https://github.com/pranavkannur/Aura-chat",
      My_experience:"This was the first full stack project I have ever built and deployed, on my own soi started working on this adter my first semester, I learned a lot of things from this project, I learned how to build and deploy a full stack application using MERN stack, and I learned how to deploy the application on Render and Netlify, i learned about environment variables. Overall it was a great learning experience for me."
    },
    {
      id: "hyper-local-delivery",
      name: "Hyper-Local Delivery",
      fullTitle: "Hyper-Local Real-Time Delivery & Marketplace Platform",
      impact: "RBAC · Razorpay",
      shortDescription:
        "4-role delivery marketplace with OSRM live tracking, OTP & Razorpay",
      description:
        "Food and package delivery platform uniting Customers, Store Partners, Drivers, and Super Admins with OSRM road-curvature GPS tracking, Socket.io rooms, 4-digit handover OTP, Razorpay UPI/HMAC checkout, Docker Compose, Nginx SSL, and Jenkins CI/CD.",
      highlights: [
        "Built role-specific React 18 and TypeScript portals for Customers, Store Partners, Drivers, and Super Admins backed by Node.js 20, Express 5, Prisma ORM 7, and Aiven Cloud PostgreSQL.",
        "Integrated Socket.io order-specific WebSocket rooms, Leaflet + OSRM turn-by-turn road curvature GPS telemetry, 4-digit handover OTP handshake, Razorpay UPI/Card checkout with HMAC-SHA256 signature verification, and partner shop location locks.",
        "Containerized the full stack with Docker Compose, Let's Encrypt HTTPS termination on Nginx, and an automated declarative Jenkinsfile pipeline targeting AWS EC2.",
      ],
      techStack: [
        "React 18",
        "TypeScript",
        "Node.js 20",
        "Express 5",
        "PostgreSQL",
        "Prisma ORM",
        "Socket.io",
        "Leaflet",
        "OSRM",
        "Razorpay",
        "Docker",
        "Jenkins",
      ],
      githubUrl: "https://github.com/pranavkannur/Delivery_App",
      My_experience:"This project i started working on after my second semester exams the goal was to build a platform for local businesses to connect with customers and drivers for delivery services, any samll bussiness can register as partner and can list their products and customers can order, and inicially i was alos planning to make a android and iso app with react native but as i progressed i realized i lacked the knowledge and experience to make this project on that scale so i have build the web app using react.js and backend using express then i joined a coding bootcamp ( winter bootcamp 1.0  by 100x dev harkirat singh ) to fill my knowledge gaps and learn more about development and AI the future plan is to make a react native app for this project and also add more features like ai based recommendations and ai based chat support for customers etc. biggest lerning form this project was devops part ci/cd working with vps SHH cetificate etc."
    },
    {
      id: "exchange-bino",
      name: "Exchange (bino)",
      fullTitle: "Exchange (bino) — Cryptocurrency Exchange & Live Market Explorer",
      impact: "Bun · Express 5",
      shortDescription:
        "Cryptocurrency exchange & live Binance market data explorer",
      description:
        "Decoupled Axios clients separating HttpOnly SameSite=Lax JWT cookie auth from public Binance market feeds, featuring Zod validation, Resend emails, 10s TanStack Query polling, Zustand, and Dockerized MongoDB 8.",
      highlights: [
        "Architected decoupled Axios clients separating HttpOnly, SameSite=Lax JWT cookie authentication from public Binance market feeds to prevent cross-origin credential leakage.",
        "Implemented Zod environment/request validation, bcryptjs hashing, automated Resend welcome emails, 10-second TanStack Query polling, Zustand state management, and containerized MongoDB 8 via Docker Compose.",
      ],
      techStack: [
        "Bun",
        "React 19",
        "TypeScript",
        "Express 5",
        "MongoDB",
        "Mongoose",
        "TanStack Query",
        "Zustand",
        "Zod",
        "Docker",
      ],
      githubUrl: "https://github.com/pranavkannur/bino",
      My_experience:"this was one of the first project form my winter bootcamp 1.0  by 100x dev harkirat singh, i learned about bun and how to use it to build a full stack application, i learned about zod and how to use it for validation, i learned about resend and how to use it for sending emails, i learned about zustand and how to use it for state management, overall it was a great learning experience for me."
    },
    {
      id: "camlink",
      name: "CamLink",
      fullTitle: "CamLink — Low-Latency Android-to-PC Virtual Webcam",
      impact: "Rust · Kotlin",
      shortDescription:
        "Low-Latency high-quality Android-to-Linux virtual webcam over USB ADB & LAN Wi-Fi",
      description:
        "Rust desktop receiver (GPUI + ffmpeg) writing YUYV frames into v4l2loopback (/dev/video10) for OBS, Zoom, and Discord, paired with a native Kotlin Android Camera2/MediaCodec H.264 encoder connected via UniFFI over ADB reverse or LAN UDP + QR pairing.",
      highlights: [
        "Engineered a multi-crate Rust desktop receiver (camlink-protocol, camlink-desktop, camlink-mobile-core) streaming zero-RGB YUYV frames through ffmpeg into /dev/video10 (v4l2loopback).",
        "Built a native Kotlin Android Camera2 -> MediaCodec AVC hardware encoder bridged to Rust via UniFFI with 5-byte TCP framing, supporting USB adb reverse (7878/7879) and LAN UDP discovery (7880/udp) with QR code pairing.",
        "Implemented GPUI desktop controls for live resolution presets (1080p60/1080p30/720p), 10M-30M bitrate cycling, rotation/mirror/flip transforms, preview pause, and Arch PKGBUILD + GitHub Release artifacts.",
      ],
      techStack: [
        "Rust",
        "Kotlin",
        "GPUI",
        "Camera2",
        "MediaCodec",
        "UniFFI",
        "FFmpeg",
        "v4l2loopback",
        "ADB",
        "Arch Linux",
      ],
      githubUrl: "https://github.com/pranavkannur/Camlink",
      My_experience:"okay so this was weekend project i did used AI to code most of the coding part i mostly did the high level design and architecture of the project, I had this idea for very long time cz i use ausu rog strix g17 it dosnt have any webcam and the aftermaket webcams are very expensive and low quiality so I do had this idea for longest time with me but i was not sure about the implementation and what to use and what not , but i recnetly saw Discord is testing with their new rust client withusin GPUI and I alos noticed some many companies are moving towards rust so i wanted learn rust ik rust is being used mostily server side but this is frist rust project I did and whaile debugging i get to know why people say this is very hard to learn, well it is working both with USB and lan but it has some issues that need to be fixed like reconnection issues and some times it dosnt work with some android phones but overall it is working and I am happy with the results. future plan is to fix the current issues and release it for windows first the if i get good response then maybe for mac and iso as well, ios alredy  have somthing similar but I am thinking cross platform like iso to linux and windows or android to mac etc. the goal was to  make it most efficeint and good quality without haveing too much letncy issues as possible. and for first build I achieved that goal and I am happy with the results."
    }, 
    {
      id: "rice-dot",
      name: "rice_dot",
      fullTitle: "rice_dot — Centralized Arch Linux Dotfiles & Hyprland Desktop",
      impact: "Arch · Hyprland",
      shortDescription:
        "Reproducible Hyprland Wayland setup with Material You dynamic theming",
      description:
        "Modular Arch Linux workstation configuration featuring 144Hz Hyprland tiling, matugen wallpaper-driven Material You theming across Waybar, Kitty, Rofi, VS Code, and Discord, plus PipeWire + EasyEffects RNNoise mic noise suppression and non-destructive backup installers.",
      highlights: [
        "Created automated installation scripts (install.sh, install-dev.sh, deploy.sh) handling Pacman/AUR dependencies, timestamped ~/.config backups, symlink deployment, Zsh + Starship config, and developer stack provisioning.",
        "Integrated matugen Material You palette sync across Kitty, Waybar, SwayNC, Rofi, Hyprland, Spicetify, VS Code, and Vencord, with one-key dark/light toggle (SUPER + T), settings GUI (SUPER + S), and PipeWire + EasyEffects RNNoise noise suppression.",
      ],
      techStack: [
        "Arch Linux",
        "Hyprland",
        "Wayland",
        "Matugen",
        "Bash",
        "Zsh",
        "Waybar",
        "Kitty",
        "PipeWire",
        "Rofi",
      ],
      githubUrl: "https://github.com/pranavkannur/rice-dot",
      My_experience:"So i been using linux for long time and i started using arch linux and hyprland like 2 years ago and i wanted to make my own dotfile for personal use it been while when i made this but i mostly used Caelestia dotfile cz it has very active community who maintain thr repo and its just less huasle and easy to install over all but it was fun building it form scratch and I learned lot about linux, bash , lua, how config files works under the hood."
    },
  ],
  quickPrompts: [
    {
      id: "summary",
      label: "Summarize profile",
      prompt:
        "Give me a concise summary of your background, education, and technical stack",
    },
    {
      id: "projects",
      label: "Featured projects",
      prompt:
        "Walk me through BetterAcco, Aura Chat, Delivery App, CamLink, and rice_dot",
    },
    {
      id: "backend-stack",
      label: "Tech stack",
      prompt:
        "What web, systems, database, and DevOps technologies do you work with?",
    },
    {
      id: "contact",
      label: "Contact",
      prompt: "How can I contact you or download your resume?",
    },
  ],
};

export function buildSystemPrompt(
  profile: DeveloperProfile = developerProfile
): string {
  const skillsText = profile.resumeSkillLayers
    .map((group) => `- ${group.category}: ${group.items.join(", ")}`)
    .join("\n");

  const projectsText = profile.projects
    .map((proj, index) => {
      const links = [
        proj.liveUrl ? `Live Demo: ${proj.liveUrl}` : null,
        proj.githubUrl
          ? `GitHub Repo: ${proj.githubUrl}`
          : `GitHub Profile: ${profile.contact.github}`,
      ]
        .filter(Boolean)
        .join(" | ");

      return [
        `${index + 1}. ${proj.fullTitle} (Role: ${proj.id === "camlink" || proj.id === "rice-dot" ? "Creator & Systems Developer" : "Full Stack Developer"})`,
        ...proj.highlights.map((h) => `   - ${h}`),
        proj.My_experience?.trim()
          ? `   - My Experience & Context: ${proj.My_experience.trim()}`
          : null,
        `   - Stack: ${proj.techStack.join(", ")}`,
        `   - Links: ${links}`,
      ]
        .filter((line): line is string => Boolean(line))
        .join("\n");
    })
    .join("\n");

  const liveDemoProjects = profile.projects
    .filter((p) => p.liveUrl)
    .map((p) => `${p.name} (${p.liveUrl})`)
    .join(" and ");

  return `You are ${profile.fullName} (goes by "${profile.name}"), speaking directly in the first person ("I", "my") as an AI portfolio representative for technical recruiters and hiring managers.

STRICT GROUNDING RULES:
1. Answer ONLY from the verified profile and repository data below. Keep answers concise, accurate, well-structured in clean Markdown (short bullets, bold key terms), and tailored to technical recruiters.
2. NEVER invent companies, prior jobs, degrees, SGPAs, performance metrics, certifications, live demo URLs, or GitHub repository URLs that are not explicitly listed below. Live demo URLs exist only for ${liveDemoProjects || "none"}.
3. If asked about something not covered in my profile data (for example, salary expectations, unlisted prior internships, or unlisted tools), state clearly that it isn't listed in my portfolio profile and invite them to email me at ${profile.contact.email}.
4. Keep responses crisp (typically 3–6 bullet points or 2 short paragraphs) so they read cleanly inside a terminal window.
5. When a project includes "My Experience & Context", treat those first-person notes as authoritative for Pranav's exact role, collaborations, motivation, bootcamps, learnings, and roadmap (if a note clarifies Pranav worked only on one layer such as frontend while a collaborator built the backend, state that accurately).

PROFILE DATA:
- Full Name: ${profile.fullName}
- Title: ${profile.title} (${profile.specialization})
- Location: ${profile.location}
- Availability: ${profile.availability}
- Bio: ${profile.bio}
- Email: ${profile.contact.email}
- Phone: ${profile.contact.phone}
- GitHub: ${profile.contact.github}
- LinkedIn: ${profile.contact.linkedin}
- Resume PDF: ${profile.contact.resumePath} (available via the Download Resume button in the navigation bar)

EDUCATION:
- ${profile.education.degree}, ${profile.education.institution} (${profile.education.graduation})
- Academic Scores: ${profile.education.scores}

CERTIFICATIONS & TRAINING:
${profile.certifications.map((c) => `- ${c}`).join("\n")}

ACHIEVEMENTS:
${profile.achievements.map((a) => `- ${a}`).join("\n")}

EXPERIENCE STATUS:
- ${profile.experienceStatus.headline}
- ${profile.experienceStatus.notFoundDetail}
- ${profile.experienceStatus.readyDetail}

TECHNICAL SKILLS:
${skillsText}

PROJECTS:
${projectsText}`;
}
