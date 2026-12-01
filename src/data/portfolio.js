// ------------------------------------------------------------
//  All portfolio content lives here (same data as the old site).
//  Edit text, links or images in this one file.
// ------------------------------------------------------------

export const profile = {
  name: 'Abdul Hafeez',
  firstName: 'Abdul',
  lastName: 'Hafeez',
  role: 'Full Stack Developer & AI/ML Engineer',
  photo: '/me.png',
  tagline:
    "I'm Abdul Hafeez, a Full-Stack & AI Engineer helping startups go from concept to working AI products in weeks, not months.",
  about: [
    'With over 7 years of hands-on experience, I specialize in building modern websites, mobile apps, SaaS platforms, and AI-driven MVPs that accelerate business growth. I design and develop AI agents, LLM-powered chatbots, and automation workflows that bring intelligence and efficiency to digital products.',
    'From crafting scalable SaaS systems to delivering interactive dashboards and custom AI integrations, I help founders turn ideas into revenue-generating realities. My work has empowered teams across the globe, saving them hours of manual effort and unlocking new levels of productivity.',
    "I'm passionate about building meaningful tech that solves real-world problems and creates lasting impact. When I'm not coding, I'm exploring new innovations, learning emerging AI trends, and finding creative inspiration through travel.",
  ],
  bookDemo:
    'https://calendar.google.com/calendar/u/0/r/eventedit?add=devabdulhafeez@gmail.com&text=Demo%20Meeting%20with%20Abdul',
}

export const contact = {
  email: 'devabdulhafeez@gmail.com',
  phone: '+92 304-8111212',
  location: 'Office 276B, Phase 4 DHA, Lahore',
}

export const skills = [
  { name: 'AI/ML', level: 92 },
  { name: 'MERN', level: 95 },
  { name: 'Full Stack', level: 90 },
]

export const stats = [
  { count: 65, label: 'Projects' },
  { count: 7, label: 'Years Experience', suffix: '+' },
  { count: 80, label: 'Happy Clients' },
]

export const servicesIntro =
  'I provide the best services to ensure that the end-to-end journey with products meets desired outcomes and identifies new opportunities to create better user experiences.'

export const services = [
  {
    key: 'web',
    service: 'Web development',
    description:
      'Building responsive, modern websites and web applications using cutting-edge technologies like React, Node.js, and cloud platforms for optimal performance and user experience.',
  },
  {
    key: 'ai',
    service: 'AI/ML Engineer',
    description:
      'Developing intelligent solutions and machine learning models to automate processes, analyze data, and create AI-powered applications that drive business innovation and efficiency.',
  },
  {
    key: 'mobile',
    service: 'Mobile Apps',
    description:
      'Creating cross-platform mobile applications with React Native and Flutter, delivering native performance and seamless user experiences across iOS and Android devices.',
  },
  {
    key: 'bot',
    service: 'AI Chatbots & Agents',
    description:
      'Building intelligent conversational AI agents and chatbots powered by LLMs that understand context, provide personalized responses, and automate customer interactions to enhance user engagement and operational efficiency.',
  },
  {
    key: 'auto',
    service: 'AI Automation',
    description:
      'Creating intelligent automation workflows and AI-powered systems that streamline business processes, reduce manual work, and enable smart decision-making through machine learning and natural language processing.',
  },
  {
    key: 'native',
    service: 'iOS & Android Apps',
    description:
      'Building native iOS and Android applications with platform-specific optimizations, ensuring high performance, security, and adherence to platform guidelines and best practices.',
  },
]

// Projects with live links. The first ones come from Recent_Projects.pdf.
export const featuredProjects = [
  {
    id: 'prospectra',
    name: 'Prospectra',
    href: 'https://prospectra-lead-generation-automati.vercel.app/',
    img: '/covers/prospectra.webp',
    description:
      'An AI and RAG-powered lead generation engine that turns a single keyword into a de-duplicated, AI-scored list of hiring-intent leads. Pulls live roles from public job APIs, enriches contacts, ranks leads with semantic embeddings, and drafts personalized outreach hooks — all with bring-your-own-key privacy (keys never stored).',
    techStack: ['React', 'Next.js', 'RAG', 'OpenAI', 'Gemini', 'Embeddings', 'Hunter API', 'Vercel'],
  },
  {
    id: 'legal-intelligence',
    name: 'LegalIntelligence',
    href: 'https://legal-contract-intelligence-rag.vercel.app/',
    img: '/covers/legal-intelligence.webp',
    description:
      'A RAG-based multi-agent contract analysis system. Upload a contract and get citation-backed Q&A, playbook-driven risk review with missing-clause detection, precedent search, clause-by-clause comparison of two contracts and a full risk report exported to PDF.',
    techStack: ['FastAPI', 'LangGraph', 'Gemini', 'Qdrant', 'PostgreSQL', 'Next.js', 'TypeScript', 'Docker'],
  },
  {
    id: 'website-rag-chatbot',
    name: 'Website RAG Chatbot',
    href: 'https://website-rag-chat-bott.vercel.app/',
    img: '/covers/website-rag-chatbot.webp',
    description:
      'Chat with any website. It crawls and indexes a site, then answers questions with citation-backed responses drawn only from the source pages, using an agentic retrieve, grade and rewrite loop. Bring-your-own-key design (keys never stored) and SSRF protection for public use.',
    techStack: ['FastAPI', 'LangChain', 'LangGraph', 'Chroma', 'OpenAI', 'Gemini', 'React', 'GSAP'],
  },
  {
    id: 'talentlens-ai',
    name: 'TalentLens AI',
    href: 'https://talent-lens-ai-weld.vercel.app',
    img: '/covers/talentlens-ai.webp',
    description:
      'An AI-powered resume to job matching system. It extracts skills, titles, education and experience with an NLP pipeline, then produces an explainable compatibility score across four pillars (semantic understanding, hard skills, experience and keywords), with weights that adapt to each role and clear strengths, gaps and recommendations.',
    techStack: ['Python', 'FastAPI', 'spaCy', 'Sentence Transformers', 'PostgreSQL', 'pgvector', 'Next.js', 'Docker'],
  },
  {
    id: 'edvenity',
    name: 'Edvenity',
    href: 'https://edvenity.com',
    img: '/covers/edvenity.webp',
    description:
      'An AI-powered recruitment and talent management platform covering the whole hiring lifecycle: intelligent talent matching, AI-led technical and behavioural interviews, skills assessments, an applicant tracking system with recruiter dashboards, and career tools for candidates.',
    techStack: ['AI Talent Matching', 'AI Interviews', 'Assessments', 'ATS', 'Analytics'],
  },
  {
    id: 'visionx',
    name: 'VisionX',
    href: 'https://visionx.io',
    img: '/covers/visionx.webp',
    description:
      'An enterprise Vision AI platform that turns existing cameras into operational intelligence: real-time object detection, safety and queue monitoring, anomaly alerts, AI agents that trigger automated actions, and a central command center across sites.',
    techStack: ['Computer Vision', 'Agentic AI', 'Real-time Monitoring', 'Dashboards', 'Integrations'],
  },
  {
    id: 'sooqsense',
    name: 'SooqSense',
    href: 'https://sooqsense.com',
    img: '/covers/sooqsense.webp',
    description:
      'An agentic AI CRM that unifies Gmail, Google Calendar, HubSpot, Salesforce and Slack into one view, scores relationship health, builds a prioritised daily action queue and drafts personalised follow-ups that are sent only after human approval.',
    techStack: ['Agentic AI', 'CRM', 'HubSpot', 'Salesforce', 'Slack', 'Webhooks'],
  },
  {
    id: 'looview',
    name: 'LooView',
    href: 'https://looview.io/',
    img: '/covers/looview.webp',
    description:
      'A unique platform that makes hygiene visible by allowing users to rate and review public restrooms. Features AI-driven reviews, GPS auto-tagging, and anonymous contributions to help people find clean facilities worldwide.',
    techStack: ['React', 'Next.js', 'Node.js', 'MongoDB', 'AI/ML', 'Google Maps API'],
  },
  {
    id: 'vesello',
    name: 'Vesello',
    href: 'https://app.vesello.net/',
    img: '/covers/vesello.webp',
    description:
      'An elegant digital wedding invitation platform with beautiful animations, RSVP management, and event timeline features. Includes seating chart finder, wedding menu display, accommodation info, and multi-language support.',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'MongoDB'],
  },
  {
    id: 'challenger-mode',
    name: 'Challenger Mode',
    href: 'https://www.challengermode.com/',
    img: '/covers/challenger-mode.webp',
    description:
      'An esports tournament and matchmaking platform that powers competitive gaming experiences. The system handles automated tournament brackets, real-time match tracking, and integration with popular gaming titles for seamless competitive play.',
    techStack: ['React', 'TypeScript', 'GraphQL', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    id: 'charity-stars',
    name: 'Charity Stars',
    href: 'https://www.charitystars.com/',
    img: '/covers/charity-stars.webp',
    description:
      'A global charity auction platform connecting celebrities and organizations with donors worldwide. The platform enables unique experiences and memorabilia auctions to raise funds for charitable causes, featuring real-time bidding and secure payment processing.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS', 'Socket.io'],
  },
  {
    id: 'hotel-treats',
    name: 'Hotel Treats',
    href: 'https://www.hoteltreats.com/en',
    img: '/covers/hotel-treats.webp',
    description:
      'A luxury hotel booking platform offering curated staycation experiences with exclusive perks and amenities. The platform features advanced search filters, real-time availability, and integrated review systems for informed booking decisions.',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'Google Maps API'],
  },
]

export const projects = {
  mobile: [
    {
      id: 'mobile-ecommerce-app',
      src: '/covers/mobile-ecommerce-app.webp',
      name: 'Mobile E-commerce App',
      description:
        'A feature-rich mobile e-commerce application with seamless shopping experience, push notifications, and secure payment integration. The app includes product catalogs, wishlist functionality, and real-time order tracking.',
      techStack: ['React Native', 'Redux', 'Node.js', 'MongoDB', 'Stripe', 'Firebase'],
    },
  ],
  web: [
    {
      id: 'foods-home',
      src: '/covers/foods-home.webp',
      name: 'Foods Home',
      href: 'https://foods-user-side.vercel.app/',
      description:
        'A modern food delivery application with intuitive UI for browsing restaurants, customizing orders, and real-time delivery tracking. Features include smart recommendations, seamless checkout, and order history management.',
      techStack: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Vercel'],
    },
    {
      id: 'lemon-tart',
      src: '/covers/lemon-tart.webp',
      name: 'Lemon Tart',
      href: 'https://lemontart.pk/',
      description:
        'An elegant e-commerce platform for a premium bakery brand, featuring beautiful product showcases, custom order scheduling, and a seamless shopping experience. The platform includes an admin dashboard for inventory and order management.',
      techStack: ['React', 'Express.js', 'MongoDB', 'Cloudinary', 'Stripe', 'Tailwind CSS'],
    },
    {
      id: 'epic-consultants',
      name: 'Epic Consultants',
      src: '/covers/epic-consultants.webp',
      description:
        'A professional consulting firm website with dynamic service showcases, team profiles, and client testimonials. Features include a contact management system, blog integration, and analytics dashboard for business insights.',
      techStack: ['React', 'Next.js', 'Sanity CMS', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    },
    {
      id: 'saas-dashboard',
      src: '/covers/saas-dashboard.webp',
      name: 'SaaS Analytics Dashboard',
      description:
        'A comprehensive analytics dashboard for SaaS businesses featuring real-time metrics, user behavior tracking, and customizable reporting. Built with modern charting libraries for intuitive data visualization.',
      techStack: ['React', 'TypeScript', 'D3.js', 'Node.js', 'PostgreSQL', 'Redis'],
    },
    {
      id: 'real-estate-platform',
      src: '/covers/real-estate-platform.webp',
      name: 'Real Estate Platform',
      description:
        'A modern real estate listing platform with advanced search filters, virtual tours, and mortgage calculators. Features include property comparison, neighborhood insights, and agent communication tools.',
      techStack: ['Next.js', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Mapbox', 'AWS S3'],
    },
    {
      id: 'healthcare-portal',
      src: '/covers/healthcare-portal.webp',
      name: 'Healthcare Patient Portal',
      description:
        'A secure healthcare portal enabling patients to manage appointments, view medical records, and communicate with healthcare providers. HIPAA-compliant with telemedicine integration capabilities.',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Twilio'],
    },
    {
      id: 'learning-management',
      src: '/covers/learning-management.webp',
      name: 'Learning Management System',
      description:
        'An interactive e-learning platform with course management, video streaming, quizzes, and progress tracking. Features include certificates generation, discussion forums, and instructor dashboards.',
      techStack: ['React', 'Django', 'PostgreSQL', 'AWS', 'Cloudflare', 'Stripe'],
    },
    {
      id: 'project-management',
      src: '/covers/project-management.webp',
      name: 'Project Management Tool',
      description:
        'A collaborative project management application with Kanban boards, Gantt charts, and team communication features. Includes time tracking, resource allocation, and automated reporting capabilities.',
      techStack: ['Vue.js', 'Node.js', 'GraphQL', 'MongoDB', 'Redis', 'Docker'],
    },
    {
      id: 'fintech-dashboard',
      src: '/covers/fintech-dashboard.webp',
      name: 'FinTech Investment Dashboard',
      description:
        'A sophisticated financial dashboard for portfolio management with real-time market data, performance analytics, and automated investment recommendations powered by AI algorithms.',
      techStack: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'TensorFlow'],
    },
    {
      id: 'social-media-platform',
      src: '/covers/social-media-platform.webp',
      name: 'Social Media Platform',
      description:
        'A modern social networking platform with content sharing, real-time messaging, and community features. Includes content moderation tools, analytics dashboard, and monetization capabilities.',
      techStack: ['Next.js', 'GraphQL', 'PostgreSQL', 'Redis', 'AWS', 'Elasticsearch'],
    },
  ],
  multiScreen: [
    {
      id: 'fitness-ecosystem',
      src: '/covers/fitness-ecosystem.webp',
      name: 'Fitness Tracking Ecosystem',
      description:
        'A comprehensive fitness platform spanning web and mobile, featuring workout tracking, nutrition logging, and social challenges. Integrates with wearables and provides personalized AI coaching.',
      techStack: ['React Native', 'React', 'Node.js', 'MongoDB', 'TensorFlow', 'Apple HealthKit'],
    },
    {
      id: 'restaurant-management',
      src: '/covers/restaurant-management.webp',
      name: 'Restaurant Management System',
      description:
        'An all-in-one restaurant management solution with POS system, inventory management, and customer-facing mobile ordering. Features include table reservations, kitchen display system, and analytics.',
      techStack: ['React', 'React Native', 'Node.js', 'PostgreSQL', 'Stripe', 'Firebase'],
    },
    {
      id: 'event-management',
      src: '/covers/event-management.webp',
      name: 'Event Management Platform',
      description:
        'A full-featured event management platform with ticketing, attendee management, and live streaming capabilities. Includes mobile check-in app, virtual event support, and comprehensive analytics.',
      techStack: ['Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'Stripe', 'Agora'],
    },
  ],
}

export const categories = [
  { key: 'all', label: 'All Projects' },
  { key: 'mobile', label: 'Mobile Apps' },
  { key: 'web', label: 'Web Apps' },
  { key: 'multiScreen', label: 'Multi-Platform' },
]

export const categoryLabel = { mobile: 'Mobile', web: 'Web', multiScreen: 'Multi-Platform' }

// Projects with a live link are listed first, the rest move to the bottom
export const allProjects = [
  ...projects.mobile.map((p) => ({ ...p, category: 'mobile' })),
  ...projects.web.map((p) => ({ ...p, category: 'web' })),
  ...projects.multiScreen.map((p) => ({ ...p, category: 'multiScreen' })),
].sort((a, b) => Number(!!b.href) - Number(!!a.href))

export const techMarquee = [
  'React', 'Next.js', 'Node.js', 'TypeScript', 'React Native', 'Flutter', 'OpenAI', 'Gemini',
  'RAG', 'LLM Agents', 'MongoDB', 'PostgreSQL', 'GraphQL', 'Redis', 'Docker', 'AWS', 'TensorFlow',
  'FastAPI', 'Stripe', 'Tailwind CSS',
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#work' },
  { label: 'Contacts', href: '#contact' },
]
