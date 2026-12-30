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
  { value: 50, suffix: "+", label: "Projects delivered" },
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
  { title: "SEO", items: ["Technical SEO", "On-page SEO", "Google Search Console", "Google Analytics", "XML sitemaps", "Site speed optimization", "Mobile responsiveness"] },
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
      "Integrated REST APIs with consistent loading, error and empty states, and handled authenticated routes and form validation across the app.",
      "Worked closely with designers and backend engineers in a remote team, estimating tasks, reviewing pull requests and shipping features in regular releases.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "REST APIs", "Git"],
  },
  {
    title: "Web Developer",
    company: "Nocsys Cloud",
    period: "2024",
    location: "Project engagement · Izmir, Turkey",
    points: [
      "Developed Node.js/Express APIs, MongoDB models, AWS Lambda processing, analytics visualizations and CI/CD workflows for an IoT energy-management platform.",
      "Improved data-processing speed by 50% through a serverless architecture and efficient API design.",
      "Designed MongoDB schemas for device readings, sites and users, and built aggregation queries that power the platform's consumption reports.",
      "Built interactive dashboards and charts that turn raw IoT energy data into clear usage trends for end users.",
      "Set up CI/CD pipelines for automated testing and deployment, and documented the APIs for the wider engineering team.",
    ],
    stack: ["Node.js", "Express", "MongoDB", "AWS Lambda", "CI/CD"],
  },
  {
    title: "Web Developer",
    company: "Reaco Business Consults",
    period: "2023",
    location: "Remote contract · Abuja, Nigeria",
    points: [
      "Translated client requirements into responsive web applications, maintained consistent visual systems, and resolved production issues through rigorous QA.",
      "Built and maintained company and client websites, from page layouts and content structure to contact and enquiry forms.",
      "Improved site speed, on-page SEO and mobile responsiveness across existing web properties.",
      "Managed hosting, domains and routine updates, and handled post-launch fixes and content changes for clients.",
    ],
    stack: ["React", "WordPress", "Responsive UI", "SEO", "QA"],
  },
  {
    title: "Software / Applications Developer",
    company: "Layer3 Limited",
    period: "2022 – 2025",
    location: "Remote contract · Abuja, Nigeria",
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
    location: "Remote contract · Abuja, Nigeria",
    points: [
      "Delivered Django and React applications that improved user engagement by 30%.",
      "Automated deployment workflows that reduced time to market by 25%.",
      "Built Django REST APIs, data models and admin tooling behind client-facing React frontends.",
      "Turned client briefs and designs into responsive, accessible interfaces, working directly with stakeholders on scope and feedback.",
      "Maintained and extended live client projects, fixing bugs, adding features and keeping dependencies up to date.",
    ],
    stack: ["Django", "Python", "React", "PostgreSQL", "CI/CD"],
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

export type LiveWork = {
  title: string;
  url: string;
  region: string;
  type: string;
  group: "Platforms" | "Business" | "Ecommerce & Booking" | "Tech & IT";
  description: string;
  tags: string[];
  image: string;
  featured?: boolean;
};

const live = (slug: string) => `/images/live/${slug}.jpg`;

export const liveWorks: LiveWork[] = [
  {
    title: "Janus Payroll",
    url: "https://januspayroll.com/",
    region: "Nigeria",
    type: "Fintech · Payroll SaaS",
    group: "Platforms",
    description:
      "Payroll infrastructure for Nigerian companies: statutory PAYE, pension, NHF and NHIS computed per state, maker-checker approvals, bank-transfer disbursement and an immutable audit trail.",
    tags: ["React", "Fintech", "Compliance"],
    image: live("janus-payroll"),
    featured: true,
  },
  {
    title: "KayaHelp",
    url: "https://www.kaya.help/",
    region: "Nigeria",
    type: "Service marketplace",
    group: "Platforms",
    description:
      "A marketplace for booking ID-verified local artisans, with job tracking and escrow-style payments released only when the customer confirms the work is done.",
    tags: ["Next.js", "Marketplace", "Payments"],
    image: live("kayahelp"),
    featured: true,
  },
  {
    title: "Ratio Energy",
    url: "https://ratio.energy/",
    region: "International",
    type: "Energy tech · AI platform",
    group: "Platforms",
    description:
      "Platform site for an energy-storage company whose AI tools cover the whole project lifecycle: investment simulation, real-time battery management and automated market trading.",
    tags: ["Next.js", "Energy tech", "AI"],
    image: live("ratio-energy"),
    featured: true,
  },
  {
    title: "WearInLaw",
    url: "https://wearinlaw.com/",
    region: "Pakistan",
    type: "Fashion ecommerce",
    group: "Ecommerce & Booking",
    description:
      "A fashion storefront built around collection browsing, product discovery, bestsellers and a clear, mobile-friendly path from product to checkout.",
    tags: ["WordPress", "WooCommerce", "Elementor"],
    image: live("wearinlaw"),
    featured: true,
  },
  {
    title: "Adventures in Unspoiled Spain",
    url: "https://adventuresinunspoiledspain.com/",
    region: "Spain",
    type: "Travel & booking",
    group: "Ecommerce & Booking",
    description:
      "A content-rich travel site that takes visitors from inspiration to tour details, dates and booking for small-group day trips from Madrid.",
    tags: ["WordPress", "WooCommerce", "Booking flow"],
    image: live("unspoiled-spain"),
    featured: true,
  },
  {
    title: "USA Industrial Motor Repair",
    url: "https://usamotorrepair.com/",
    region: "USA",
    type: "Industrial services",
    group: "Business",
    description:
      "A lead-generation site that puts emergency service information, nationwide capability and fast-quote actions in front of industrial buyers.",
    tags: ["WordPress", "Elementor", "Lead generation"],
    image: live("usa-motor-repair"),
    featured: true,
  },
  {
    title: "Sullivans Aircon & Refrigeration",
    url: "https://sullivansac.com/",
    region: "South Africa",
    type: "Service business",
    group: "Business",
    description:
      "A modern presence for a cooling and refrigeration company, giving residential and commercial visitors a direct route to services, past work and contact.",
    tags: ["Next.js", "React", "Responsive UI"],
    image: live("sullivans"),
  },
  {
    title: "fluxxIT",
    url: "https://www.fluxxit.net/",
    region: "Belgium",
    type: "IT consultancy",
    group: "Tech & IT",
    description: "Corporate site for an IT consultancy, with service pages and an insights blog.",
    tags: ["WordPress", "Elementor"],
    image: live("fluxxit"),
  },
  {
    title: "Easytect",
    url: "https://easytect.de/",
    region: "Germany",
    type: "IT services",
    group: "Tech & IT",
    description: "German-language site for an IT, accounting and marketing services provider.",
    tags: ["WordPress", "Elementor"],
    image: live("easytect"),
  },
  {
    title: "Hubcom",
    url: "https://hubcom.co/",
    region: "International",
    type: "Technology",
    group: "Tech & IT",
    description: "Corporate website presenting a technology company's products, platforms and solutions.",
    tags: ["WordPress", "Elementor"],
    image: live("hubcom"),
  },
  {
    title: "SharkStack",
    url: "https://sharkstack.dev/",
    region: "USA",
    type: "Development studio",
    group: "Tech & IT",
    description: "Studio website for a full-stack development and AI integration team.",
    tags: ["React", "Vite"],
    image: live("sharkstack"),
  },
  {
    title: "Northwest Gear Repair",
    url: "https://northwestgearrepair.com/",
    region: "USA",
    type: "Industrial services",
    group: "Business",
    description: "Lead-generation site for gearbox and pump repair, with a quote form above the fold.",
    tags: ["WordPress", "Elementor"],
    image: live("northwest-gear-repair"),
  },
  {
    title: "Native Book Publishers",
    url: "https://nativebookpublishers.com/",
    region: "USA",
    type: "Publishing",
    group: "Business",
    description: "Service website for a book writing, editing and publishing company, built around lead capture.",
    tags: ["Lead capture", "Service pages"],
    image: live("native-book-publishers"),
  },
  {
    title: "Campus Karolina",
    url: "https://campuskarolina.com.pl/",
    region: "Poland",
    type: "Hospitality",
    group: "Ecommerce & Booking",
    description: "Polish-language site for a lakeside holiday resort, with cabins, camping, attractions and pricing.",
    tags: ["WordPress", "Divi"],
    image: live("campus-karolina"),
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "live", label: "Live works" },
  { id: "skills", label: "Skills" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];
