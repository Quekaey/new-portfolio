export const profile = {
  name: "Felix Udeine",
  fullName: "Felix Udeine T.",
  role: "Full-Stack Software Engineer",
  email: "awesomefelixdev@gmail.com",
  phone: "+1 (918) 843-5738",
  phoneHref: "tel:+19188435738",
  location: "Remote · Open to global roles",
  tagline:
    "I design and ship production-grade web and mobile products, from payment rails and e-invoicing pipelines to remote online notarization.",
  summary: [
    "I'm a full-stack software engineer with 6+ years of experience delivering web and mobile applications across fintech, legal technology, enterprise software and business automation.",
    "I own features end to end: shaping the data model, building secure APIs, crafting fast, accessible interfaces, wiring up third-party integrations and shipping to production. I've done this inside distributed teams across the US, Turkey and Nigeria.",
  ],
  focus: [
    { title: "Fintech & Payments", text: "Stripe, Paystack, Flutterwave and VTpass integrations, wallets and bill-payment platforms." },
    { title: "Legal Tech", text: "Remote online notarization, e-signatures, identity verification and live video sessions." },
    { title: "Enterprise Integrations", text: "Odoo 17 and government e-invoicing (FIRS) middleware with webhooks, retries and status tracking." },
    { title: "Automation & AI", text: "n8n workflows, Chatwoot, and self-hosted LLMs with Ollama to remove manual operations." },
  ],
};

export const resume = {
  pdf: "/resume/Felix_Udeine_Resume.pdf",
  docx: "/resume/Felix_Udeine_Resume.docx",
};

export const socials = [
  { name: "GitHub", href: "https://github.com/Quekaey" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/felix-tobechukwu-u-821768206/" },
  { name: "Behance", href: "https://www.behance.net/felixudeine" },
  { name: "X", href: "https://twitter.com/FdPaulusic" },
] as const;

export const stats = [
  { value: 6, suffix: "+", label: "Years shipping software" },
  { value: 10, suffix: "+", label: "Teams & companies" },
  { value: 40, suffix: "+", label: "Projects delivered" },
  { value: 2, suffix: "", label: "Excellence awards" },
];

export const skillGroups = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "Python", "PHP", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "Vue.js", "Material UI", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Laravel", "FastAPI", "Django", "Strapi"] },
  { title: "Databases & Mobile", items: ["PostgreSQL", "MySQL", "MongoDB", "React Native", "Expo", "Firebase"] },
  { title: "Cloud & DevOps", items: ["AWS", "Docker", "GitHub Actions", "Linux", "Nginx", "PM2", "Render", "CI/CD"] },
  { title: "Testing & Security", items: ["Jest", "Vitest", "PHPUnit", "JWT", "OAuth", "RBAC", "Sanctum"] },
  { title: "APIs & Integrations", items: ["REST APIs", "Webhooks", "Stripe", "Paystack", "Flutterwave", "VTpass", "Odoo 17"] },
  { title: "AI & Automation", items: ["Ollama", "n8n", "Chatwoot", "LLM integration", "Workflow automation"] },
];

export const marquee = [
  "React", "TypeScript", "Next.js", "Node.js", "Laravel", "FastAPI", "PostgreSQL", "MongoDB",
  "React Native", "AWS", "Docker", "Stripe", "Strapi", "Tailwind CSS", "n8n", "Odoo 17",
];

export type Role = {
  title: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  points: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    title: "Full-Stack Developer",
    company: "Notairex",
    period: "2026 – Present",
    location: "Remote · Texas, USA",
    current: true,
    points: [
      "Engineering a remote online notarization (RON) and e-signature platform that takes clients from booking to a fully notarized document, entirely online.",
      "Built identity verification, live video notary sessions, document signing, appointment scheduling and Stripe payments into one seamless workflow.",
      "Designed role-based dashboards for customers, notaries and administrators, each showing exactly what that user needs to act on.",
    ],
    stack: ["React", "Strapi", "PostgreSQL", "Stripe", "RBAC"],
  },
  {
    title: "Frontend Developer",
    company: "SevnBytes Technologies",
    period: "2025 – 2026",
    location: "Remote contract · Abuja, Nigeria",
    points: [
      "Led frontend delivery in React, turning designs into a reusable, responsive component library wired to backend REST APIs.",
      "Raised usability and cross-browser reliability through iterative testing, code reviews and focused performance optimization.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
  {
    title: "Web Developer",
    company: "Nocsys Cloud",
    period: "2024",
    location: "Project engagement · Izmir, Turkey",
    points: [
      "Developed Node.js/Express APIs, MongoDB models, AWS Lambda processing, analytics visualizations and CI/CD workflows for an IoT energy-management platform.",
      "Improved data-processing speed by 50% through a serverless architecture and efficient API design.",
    ],
    stack: ["Node.js", "Express", "MongoDB", "AWS Lambda", "CI/CD"],
  },
  {
    title: "Web Developer",
    company: "Reaco Business Consults",
    period: "2023",
    location: "Contract · Abuja, Nigeria",
    points: [
      "Translated client requirements into responsive web applications, maintained consistent visual systems, and resolved production issues through rigorous QA.",
    ],
    stack: ["React", "Responsive UI", "QA"],
  },
  {
    title: "Software / Applications Developer",
    company: "Layer3 Limited",
    period: "2022 – 2025",
    location: "Abuja, Nigeria",
    points: [
      "Developed internal and customer-facing applications for payments, enterprise integrations and operational automation.",
      "Built a corporate platform with Next.js 14, FastAPI and MongoDB, including SEO, analytics, automated sitemaps and Ubuntu/Nginx deployment.",
      "Engineered FastAPI middleware for Odoo 17 e-invoicing across nine FIRS API endpoints, covering authentication, webhooks, retries, invoice status tracking and IRN updates.",
      "Delivered Laravel integrations for ISP customer services and payments, and contributed to platform planning, stakeholder coordination and mentoring junior developers.",
    ],
    stack: ["Next.js", "FastAPI", "Laravel", "MongoDB", "Odoo 17", "Nginx"],
  },
  {
    title: "Software Developer",
    company: "Brandz Digital",
    period: "2020 – 2022",
    location: "Abuja, Nigeria",
    points: [
      "Delivered Django and React applications that improved user engagement by 30%.",
      "Automated deployment workflows that reduced time to market by 25%.",
    ],
    stack: ["Django", "React", "CI/CD"],
  },
];

export const additionalExperience = [
  { title: "Webflow / WordPress Developer & UI/UX Designer", company: "Gabadigital", period: "2024" },
  { title: "Web Developer / IT Support Officer", company: "Reumssky Business World", period: "2022 – 2023" },
  { title: "Full-Stack Developer", company: "Locus Connect", period: "2022" },
  { title: "Full-Stack Developer", company: "Learnxplore", period: "2021 – 2022" },
  { title: "Web development & IT support roles", company: "Various", period: "2018 – 2020" },
];

export const caseStudies = [
  {
    kicker: "Legal Tech · Notairex",
    title: "Remote Online Notarization Platform",
    problem: "Notarizing a document meant scheduling an in-person visit, printing paper, and waiting days.",
    build: "An end-to-end platform with ID verification, live video sessions, e-signatures, scheduling and Stripe payments, with tailored dashboards for every role.",
    stack: ["React", "Strapi", "PostgreSQL", "Stripe"],
  },
  {
    kicker: "Enterprise · Layer3",
    title: "Odoo 17 → FIRS E-Invoicing Middleware",
    problem: "Invoices in Odoo had to be submitted to the national tax authority's (FIRS) e-invoicing APIs, which were strict and unreliable.",
    build: "FastAPI middleware across nine FIRS endpoints with auth, webhooks, automatic retries, invoice status tracking and IRN write-back into Odoo.",
    stack: ["FastAPI", "Python", "Odoo 17", "Webhooks"],
  },
  {
    kicker: "Fintech · Layer3",
    title: "Layer3Pay v2",
    problem: "Customers needed one place to pay for airtime, data, utilities and services.",
    build: "A payment and bill-services platform with VTpass and Flutterwave integrations, transactional email, server-side analytics and production infrastructure.",
    stack: ["Laravel", "React", "Next.js", "Flutterwave"],
  },
  {
    kicker: "Mobility · Client project",
    title: "Transport Booking Platform",
    problem: "A transport operator was selling seats manually, with no visibility into bookings or revenue.",
    build: "A multi-platform booking system with seat selection, QR ticket validation, wallets, payments, mobile workflows for staff and admin reporting.",
    stack: ["Laravel", "React", "React Native"],
  },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  live?: string;
  code?: string;
  tags: string[];
  category: "Client" | "Web App" | "UI/UX";
};

const img = (id: string) => `https://cdn.sanity.io/images/a3hqz1v8/production/${id}?w=800&auto=format&q=75`;

export const projects: Project[] = [
  {
    title: "KayaHelp",
    description: "A service marketplace that connects customers with vetted, trusted professionals for every home and business need.",
    image: img("46aa9a8915ac967aadc43716d2271c1396b04534-1920x1279.jpg"),
    live: "https://www.kaya.help/",
    tags: ["Marketplace", "Web App"],
    category: "Client",
  },
  {
    title: "YawaSOS",
    description: "An emergency-response platform that closes the time gap between an incident and on-time assistance.",
    image: img("7e9d1985f00efde894d6e2289afe0f11a3dba831-1920x1279.jpg"),
    live: "https://yawasos.com/",
    tags: ["Web App", "Emergency"],
    category: "Client",
  },
  {
    title: "Dillali",
    description: "Invoice management for business owners, covering income, expenses, clients, teams and products in one dashboard.",
    image: img("47da0f0437487d119b74dcc4c84b1f3fa2c56548-1440x1024.jpg"),
    live: "https://www.dillali.com/",
    code: "https://www.behance.net/gallery/141176313/dillali",
    tags: ["SaaS", "Fintech"],
    category: "Client",
  },
  {
    title: "Oviteg Multivision",
    description: "A cloud-based school management platform that automates a school's day-to-day operations.",
    image: img("ada8f06b764c78afb0dc670c5404bd28f3086648-1666x895.png"),
    live: "https://ovitegmv.com/",
    tags: ["CMS", "EdTech"],
    category: "Client",
  },
  {
    title: "TikTik",
    description: "A TikTok-style video platform with Google auth, uploads, comments, likes, category filtering and search.",
    image: img("d0f3ad55a164dab41b8a14f9738128e0613cc466-1301x796.jpg"),
    live: "https://project-tiktik.vercel.app/",
    code: "https://github.com/Quekaey/tiktik-app",
    tags: ["React", "Google Auth"],
    category: "Web App",
  },
  {
    title: "Figma Clone",
    description: "Real-time collaborative design canvas with live cursors, cursor chat, comments, reactions and shape drawing.",
    image: img("b99a875ea0a2f2141418ecc095ae9cbe22f537ec-1280x720.png"),
    code: "https://github.com/Quekaey/figma_clone",
    tags: ["React", "Real-time"],
    category: "Web App",
  },
  {
    title: "LinkedIn Clone",
    description: "Built from scratch with Next.js middleware, NextAuth, MongoDB, Recoil and Tailwind, deployed on Vercel.",
    image: img("69b9f1057041fbd10dc4379dc0a41deb11743440-1597x829.jpg"),
    live: "https://linkedin-clone-yt-zeta.vercel.app/",
    code: "https://github.com/Quekaey/linkedin-clone-yt",
    tags: ["Next.js", "MongoDB", "NextAuth"],
    category: "Web App",
  },
  {
    title: "Admin Dashboard",
    description: "A React admin suite with theming, data tables, charts, calendar and Kanban, using Syncfusion components.",
    image: img("038bb608984dae6bf7b51bf8020fd09fac2e1925-1366x800.jpg"),
    live: "https://dashboard-syncfusion.netlify.app",
    code: "https://github.com/Quekaey/dashboard-syncfusion",
    tags: ["React", "Syncfusion"],
    category: "Web App",
  },
  {
    title: "Car Showcase",
    description: "A Next.js 13 + TypeScript app that pulls live car data from RapidAPI with search, filters and pagination.",
    image: img("88260bb6b71d45bf246297bab8091bc00e8b62f7-1581x824.jpg"),
    live: "https://car-showcase-quekaey.vercel.app/",
    code: "https://github.com/Quekaey/car_showcase",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    category: "Web App",
  },
  {
    title: "Lyric Music",
    description: "A Spotify-inspired music app with a full player, lyrics, discovery, search and charts by location.",
    image: img("9f2b5be1a69329ccc91a791db5f51c49576c0d8d-1589x817.jpg"),
    live: "https://que-music-player.vercel.app/",
    code: "https://github.com/Quekaey/music_player_p",
    tags: ["React", "Redux"],
    category: "Web App",
  },
  {
    title: "Full-Stack E-commerce",
    description: "A fully responsive store with cart, checkout and end-to-end Stripe payment integration.",
    image: img("196209a332f47c8f7eac9d1176cb984679031f5d-1381x811.png"),
    code: "https://github.com/Quekaey/ecommerce",
    tags: ["React", "Stripe"],
    category: "Web App",
  },
  {
    title: "3D Portfolio",
    description: "An interactive 3D portfolio built with Three.js, Tailwind CSS and Framer Motion.",
    image: img("110c99521dd2c27e0d376577bc9c62f2acf422ce-1580x791.jpg"),
    live: "https://f-folio-dd.netlify.app/",
    code: "https://github.com/Quekaey/3d_portfolio",
    tags: ["Three.js", "React", "Framer Motion"],
    category: "Web App",
  },
  {
    title: "Real Estate",
    description: "Rental and for-sale listings with advanced filtering, property detail pages and image carousels.",
    image: img("36253bcd7c8d1128bfa598c5d4c03e6df8cb255c-1366x800.jpg"),
    live: "https://realestate-seven.vercel.app/",
    code: "https://github.com/Quekaey/realestate",
    tags: ["React", "REST API"],
    category: "Web App",
  },
  {
    title: "CRM Dashboard",
    description: "UI design and build for a cloud CRM targeting entry-level business enterprises.",
    image: img("067042d817776b5b53116492e748e8c39b46ed30-1920x1129.jpg"),
    live: "https://www.behance.net/gallery/144162739/CRM-Dashboard",
    code: "https://github.com/Quekaey/crm-dashboard-gatsby",
    tags: ["Figma", "Gatsby"],
    category: "UI/UX",
  },
  {
    title: "EduTech",
    description: "A multilingual learning-platform design that helps institutions deliver great digital learning.",
    image: img("ae3e16355a0b2863341ec1980fe6bdd1a7fd0830-1440x1024.jpg"),
    live: "https://www.behance.net/gallery/140897731/EduTech",
    tags: ["Figma", "Product Design"],
    category: "UI/UX",
  },
  {
    title: "Travel Buddy",
    description: "A mobile app design for meeting fellow travellers, making friends and finding local guides.",
    image: img("b95d617ad300d5932d65a3cb72760d94d917af25-966x896.jpg"),
    live: "https://www.behance.net/gallery/139870301/Travel-Buddy",
    tags: ["Mobile", "Figma"],
    category: "UI/UX",
  },
];

export type Testimonial = { name: string; role: string; image: string; quote: string; show?: boolean };

export const testimonials: Testimonial[] = [
  {
    name: "Md. Joynal Abdin",
    role: "Executive Secretary, Dhaka Chamber (DCCI)",
    image: "/images/reviews/abdin.jpg",
    quote: "He knows the right web development tools, a problem-solver with a can-do attitude. Our project was a success! Good job.",
  },
  {
    name: "Mobolade Akinlua",
    role: "Software Engineer, Access Bank Plc",
    image: "/images/reviews/mobolade.jpg",
    quote:
      "I have worked with Felix on several occasions. He has great skills and the instinct to make present-day technology work successfully. He understands technical concepts and knows how to apply them in numerous settings.",
  },
  {
    name: "Jennifer Ahize",
    role: "People · Product · Process",
    image: "/images/reviews/jenifer.jpg",
    quote:
      "Felix delivers awesome UI/UX designs. I love the fact that he is highly skilled and invests a lot in acquiring knowledge. I recommend the quality of his work.",
  },
  {
    name: "Damaris Onyendi",
    role: "Account Management Executive · Entrepreneur",
    image: "/images/reviews/damaris.jpg",
    quote: "He believes in his work, and stays fully invested in seeing a project from initiation to close.",
  },
  {
    name: "Stella Uddin (ANIPR)",
    role: "Digital Marketer · Customer Service",
    image: "/images/reviews/stella.jpg",
    quote:
      "He has good data analysis and interpretation skills when it comes to digital marketing, and handles any kind of marketing platform, audience and content. Timely delivery and always meets deadlines.",
  },
  {
    name: "Fatimah Oladipo (ACIPM)",
    role: "Talent Acquisition Specialist",
    image: "/images/reviews/fatimah.jpg",
    quote:
      "His specialties are identifying, developing and managing high-performance teams, business development, market research and strategy, project management, client engagement, and innovative, creative problem solving.",
  },
  {
    // Hidden: the old site's text here described Dato himself rather than Felix's work.
    // Set show to true (and replace the quote with his actual words about you) to display it.
    name: "Dato Dr. Shahril Haniffa",
    role: "Managing Director, MAHSA University",
    image: "/images/reviews/datto.jpg",
    quote: "Experienced Educational Consultant with a demonstrated history of working in the education management industry.",
    show: false,
  },
];

export const awards = [
  { title: "CEO's Award for Excellence", org: "Layer3 Limited", year: "2024" },
  { title: "Silent Hero Award", org: "Layer3 Limited", year: "2025" },
];

export const education = {
  degree: "BSc, Computer Science",
  school: "Hill City University Benin",
  period: "2017 – 2020",
  location: "Benin Republic",
  honours: "Upper Second Class Honours",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];
