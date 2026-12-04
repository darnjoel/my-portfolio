/**
 * ==========================================================================
 * PORTFOLIO CONFIGURATION — EDIT YOUR CONTENT HERE
 * ==========================================================================
 * Update your GitHub username, taglines, Mobile Apps, Web Apps,
 * App Store Previews, Design Snaps, and About tabs below.
 */

const GITHUB_USERNAME = 'darnjoel';

const TAGLINES = [
  [['Full-Stack', 'bold'], ['&', 'amp'], ['Data Analyst', 'mono']],
  [['Software', 'plain'], ['&', 'amp'], ['AI Engineer', 'mono']],
  [['BI', 'bold'], ['&', 'amp'], ['Systems Builder', 'plain']],
  [['Web App', 'plain'], ['Developer', 'mono']]
];

// Mobile Apps section (#work-mobile, 2-column grid of iPhone bezel cards)
// Add up to 6 mobile apps; empty slots render clean dashed placeholders you can fill later.
const MOBILE_TARGET_SLOTS = 2;
const MOBILE_PROJECTS = [
  {
    id: 'ikolilu-portal',
    name: 'Ikolilu Parent Portal',
    tag: 'Mobile Deep-Linking & Systems',
    shortDesc: 'SMS-to-Play-Store deep-linking engineered at Ikolilu Ghana.',
    description:
      'Mobile deep-link routing system engineered during internship at Ikolilu Ghana, routing parents directly from automated SMS alerts to the Ikolilu Parent Portal on Google Play Store.',
    liveUrl: '',
    githubUrl: 'https://github.com/darnjoel',
    accent: '#4f46e5',
    badge: 'IK',
    kind: 'phone',
    image: 'assets/images/facepassx.jpg',
    video: 'assets/videos/ikolilu-portal.mp4',
    tech: ['Deep-Linking', 'SMS Gateway', 'JavaScript', 'QA Testing'],
    highlights: [
      'One-tap SMS-to-Play-Store routing removing manual app search friction',
      'Full-stack testing, debugging, and technical runbook documentation',
      'Increased parent portal onboarding reliability across Android devices'
    ]
  }
  // TODO: Add more mobile apps here (set kind: 'phone-image' and image: '<your-screenshot-path>')
];

// Web Apps section (#work-web, 1-column full-height showcase cards)
const WEB_PROJECTS = [
  {
    id: 'adb-rag',
    name: 'ADB RAG System',
    tag: 'Enterprise AI & Hybrid Retrieval',
    shortDesc: 'Hybrid Neo4j + PostgreSQL RAG knowledge portal for Agricultural Development Bank.',
    description:
      'Internal Retrieval-Augmented Generation portal built for Agricultural Development Bank. Combines a Neo4j graph database and PostgreSQL relational store to power intelligent, context-aware document retrieval with a React frontend.',
    liveUrl: 'https://adb-docu-mind.vercel.app',
    githubUrl: 'https://github.com/darnjoel',
    accent: '#2563eb',
    badge: 'RAG',
    image: 'assets/images/adb_rag.png',
    video: 'assets/videos/adb-rag.mp4',
    tech: ['React', 'Neo4j', 'PostgreSQL', 'Python', 'RAG', 'TailwindCSS'],
    highlights: [
      'Hybrid retrieval uniting Neo4j graph relationships with PostgreSQL structured records',
      'Context-aware semantic search with cited source attribution for banking operators',
      'Interactive React interface deployed on Vercel with low-latency query routing'
    ]
  },
  {
    id: 'motion-clothing',
    name: 'Motion Clothing',
    tag: 'Full-Stack E-Commerce Storefront',
    shortDesc: 'Custom apparel storefront with cart, checkout flow & admin inventory management.',
    description:
      'Custom, mobile-responsive e-commerce storefront designed and built for Motion Clothing. Includes interactive product filtering, persistent shopping bag state, streamlined checkout, and administrative inventory tracking.',
    liveUrl: 'https://motion-clothes.netlify.app',
    githubUrl: 'https://github.com/darnjoel',
    accent: '#0f172a',
    badge: 'MC',
    image: 'assets/images/motion-home.jpg',
    video: 'assets/videos/motion-clothing.mp4',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'E-Commerce', 'Netlify'],
    highlights: [
      'Interactive apparel catalog with size/color selection and real-time bag calculations',
      'Frictionless checkout workflow optimized for mobile and desktop shoppers',
      'Administrative inventory panel and automated CI/CD deployment on Netlify'
    ]
  },
  {
    id: 'gilla-africa',
    name: 'Gilla Africa',
    tag: 'EdTech Web Platform',
    shortDesc: 'Official platform for EdTech digital learning & school-management solutions across Africa.',
    description:
      'Official web platform for Gilla Africa, an EdTech company building digital learning and school-management tools across Africa, supporting mobile deployments and institutional onboarding.',
    liveUrl: 'https://gilla-africa.com',
    githubUrl: 'https://github.com/darnjoel',
    accent: '#059669',
    badge: 'GA',
    image: 'assets/images/edumanage.jpg',
    video: 'assets/videos/gilla-africa.mp4',
    tech: ['Web Dev', 'EdTech', 'Mobile Deployment', 'TailwindCSS'],
    highlights: [
      'Showcases digital learning modules and school administration workflows',
      'Supports mobile app deployments serving schools and educators across Africa',
      'Clean, responsive interface tuned for accessibility and fast page loads'
    ]
  },
  {
    id: 'ordering-system',
    name: 'Ordering Management System',
    tag: 'Backend & Dual-DB Architecture',
    shortDesc: 'Full CRUD order workflow system running on PHP, MySQL & MongoDB.',
    description:
      'Full CRUD corporate ordering management system engineered to streamline order queues, tracking, and operational content across relational MySQL and document MongoDB backends.',
    liveUrl: '',
    githubUrl: 'https://github.com/darnjoel',
    accent: '#0284c7',
    badge: 'OM',
    image: 'assets/images/facepassx.jpg',
    video: 'assets/videos/ordering-system.mp4',
    tech: ['PHP', 'MySQL', 'MongoDB', 'Postman', 'REST APIs'],
    highlights: [
      'Hybrid persistence combining MySQL transactions with MongoDB collections',
      'Complete order lifecycle CRUD endpoints verified via Postman',
      'Input validation and operational logging middleware'
    ]
  }
];

// App Store Previews horizontal carousel (#work-store)
const STORE_PREVIEWS = [
  { image: 'assets/images/adb_rag.png', title: 'ADB RAG — Knowledge Retrieval' },
  { image: 'assets/images/motion-home.jpg', title: 'Motion Clothing — Storefront' },
  { image: 'assets/images/edumanage.jpg', title: 'Gilla Africa & Academic BI' },
  { image: 'assets/images/facepassx.jpg', title: 'Ordering & Portal Systems' }
];

// Pictures / Design Snaps view (accessible from the Dock)
const SNAPS = [
  { image: 'assets/images/adb_rag.png', title: 'ADB RAG Architecture' },
  { image: 'assets/images/motion-home.jpg', title: 'Motion Clothing Storefront' },
  { image: 'assets/images/edumanage.jpg', title: 'Gilla Africa EdTech' },
  { image: 'assets/images/facepassx.jpg', title: 'Ordering & Portal Flow' }
];

// About View stacked paper cards (Overview, Work, Journey, Academics, Tools)
const ABOUT_ORDER = ['overview', 'work', 'journey', 'academics', 'tools'];

const TOOLKIT_ITEMS = [
  // Row 0: Languages & Frontend
  {
    name: 'JavaScript',
    bg: '#F7DF1E',
    pos: [0, 0],
    svg: '<svg viewBox="0 0 24 24"><path fill="#111" d="M13.62 18.88c.46.75 1.05 1.3 2.1 1.3.88 0 1.44-.44 1.44-1.05 0-.73-.58-.99-1.55-1.41l-.53-.23c-1.54-.66-2.56-1.48-2.56-3.22 0-1.6 1.22-2.82 3.12-2.82 1.36 0 2.33.47 3.04 1.7l-1.66 1.07c-.37-.66-.76-.92-1.38-.92-.63 0-1.03.4-1.03.92 0 .64.4.9 1.32 1.3l.53.23c1.81.77 2.83 1.56 2.83 3.34 0 1.91-1.5 2.96-3.52 2.96-1.97 0-3.24-.94-3.87-2.17l1.72-1Zm-7.39.17c.33.59.64 1.09 1.37 1.09.7 0 1.14-.27 1.14-1.34v-7.24h2.13v7.27c0 2.2-1.29 3.2-3.17 3.2-1.7 0-2.69-.88-3.19-1.94l1.72-1.04Z"/></svg>'
  },
  {
    name: 'TypeScript',
    bg: '#3178C6',
    pos: [1, 0],
    svg: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M10.7 13.4H8.4V20H6.3v-6.6H4v-1.7h6.7v1.7Zm7.1 4.4c0 1.5-1.1 2.4-2.9 2.4-1.1 0-2.1-.3-2.8-.8v-1.9c.7.6 1.7 1 2.6 1 .7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.4-1.1-1.4-.6-2.3-1.3-2.3-2.7 0-1.4 1.1-2.4 2.8-2.4 1 0 1.9.2 2.5.6l-.6 1.7c-.6-.3-1.2-.5-1.8-.5-.7 0-1 .3-1 .7 0 .5.4.7 1.3 1.1 1.6.6 2.5 1.3 2.5 2.6Z"/></svg>'
  },
  {
    name: 'React',
    bg: '#20232A',
    pos: [2, 0],
    svg: '<svg viewBox="0 0 24 24" fill="#61DAFB"><circle cx="12" cy="12" r="2.15"/><ellipse cx="12" cy="12" rx="10" ry="3.85" fill="none" stroke="#61DAFB" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="10" ry="3.85" fill="none" stroke="#61DAFB" stroke-width="1.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.85" fill="none" stroke="#61DAFB" stroke-width="1.5" transform="rotate(120 12 12)"/></svg>'
  },
  {
    name: 'HTML5',
    bg: '#E34F26',
    pos: [3, 0],
    svg: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M4.2 3h15.6l-1.4 15.8L12 20.6l-6.4-1.8L4.2 3Zm3.1 3.3.3 3.2h8.7l-.2 2.2H7.8l.2 2.1h6.2l-.3 2.9-1.9.5-1.9-.5-.1-1.4H7.9l.2 3 3.9 1.1 3.9-1.1.5-5.6.2-2.2.3-3.1H7.3Z"/></svg>'
  },
  {
    name: 'CSS3',
    bg: '#1572B6',
    pos: [4, 0],
    svg: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M4.2 3h15.6l-1.4 15.8L12 20.6l-6.4-1.8L4.2 3Zm3.1 3.3.2 2.1h7.1l-.2 2.1H7.7l.2 2.1h6.3l-.3 3.1-1.9.5-1.9-.5-.1-1.4H7.9l.2 3 3.9 1.1 3.9-1.1.7-7.7.3-3.2H7.3Z"/></svg>'
  },
  // Row 1
  {
    name: 'Tailwind',
    bg: '#1E293B',
    pos: [0, 1],
    svg: '<svg viewBox="0 0 24 24" fill="#38BDF8"><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z"/></svg>'
  },
  {
    name: 'Bootstrap',
    bg: '#7952B3',
    pos: [1, 1],
    svg: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M7 5.5h5.8c2.2 0 3.7 1.1 3.7 2.9 0 1.3-.8 2.3-2 2.7 1.6.3 2.6 1.5 2.6 3.1 0 2-1.6 3.3-4.2 3.3H7v-12Zm2.3 4.8h3.1c1.1 0 1.8-.5 1.8-1.4s-.7-1.4-1.8-1.4H9.3v2.8Zm0 5.1h3.4c1.3 0 2-.6 2-1.6s-.7-1.6-2-1.6H9.3v3.2Z"/></svg>'
  },
  {
    name: 'Python',
    bg: '#1E293B',
    pos: [2, 1],
    svg: '<svg viewBox="0 0 24 24"><path fill="#3776AB" d="M11.914 1C6.2 1 6.5 3.5 6.5 3.5v2.6h5.5v.8H4.3S1 6.5 1 12.2s3 5.5 3 5.5h1.9v-2.7s-.1-3.2 3.1-3.2h5.4s3 .1 3-2.9V4S17.8 1 11.914 1Zm-3 1.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"/><path fill="#FFD43B" d="M12.086 23c5.7 0 5.4-2.5 5.4-2.5v-2.6h-5.5v-.8h7.7s3.3.4 3.3-5.3-3-5.5-3-5.5h-1.9v2.7s.1 3.2-3.1 3.2H9.6s-3-.1-3 2.9V20S6.2 23 12.086 23Zm3-1.7a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/></svg>'
  },
  {
    name: 'Node.js',
    bg: '#1E293B',
    pos: [3, 1],
    svg: '<svg viewBox="0 0 24 24"><path fill="none" stroke="#5FA04E" stroke-width="1.8" d="M12 2.5 20.5 7.3v9.4L12 21.5l-8.5-4.8V7.3L12 2.5Z"/><text x="12" y="14.5" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="7.5" fill="#5FA04E">JS</text></svg>'
  },
  {
    name: 'PHP',
    bg: '#1E293B',
    pos: [4, 1],
    svg: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M3.6 15.2 4.8 9h2.7c1.2 0 1.9.7 1.9 1.7 0 1.3-1 2.2-2.4 2.2H5.6l-.4 2.3H3.6Zm2.2-3.6h.9c.7 0 1.1-.3 1.1-1 0-.4-.3-.7-.9-.7H6.2l-.4 1.7Zm3.7 1.3L10.5 7.4h1.5l-.3 1.6h1.1c1.1 0 1.7.5 1.7 1.4 0 .2 0 .5-.1.8l-.4 1.7h-1.5l.4-1.6v-.4c0-.5-.2-.7-.8-.7h-.8l-.6 2.7H9.5Zm5.2 2.3 1.2-6.2h2.7c1.2 0 1.9.7 1.9 1.7 0 1.3-1 2.2-2.4 2.2h-1.4l-.4 2.3h-1.6Zm2.2-3.6h.9c.7 0 1.1-.3 1.1-1 0-.4-.3-.7-.9-.7h-.7l-.4 1.7Z"/></svg>'
  },
  // Row 2
  {
    name: 'Express',
    bg: '#1E293B',
    pos: [0, 2],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"><path d="M4.5 13.5h6.5c0-2.8-1.4-4.5-3.3-4.5-2 0-3.4 1.7-3.4 4.2 0 2.6 1.4 4.3 3.5 4.3 1.4 0 2.4-.6 3-1.5"/><path d="M13.5 9.2 19.5 17.5M19.5 9.2l-6 8.3"/></svg>'
  },
  {
    name: 'MySQL',
    bg: '#1E293B',
    pos: [1, 2],
    svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M19.5 16.5c-1.8-.4-2.8-1.4-3.6-2.9-.9-1.8-1.8-3.9-4.1-5.2-1.8-1-4-.8-5.7.4-.9.7-1.5 1.7-1.6 2.9 0 0 .9-.7 1.9-.6 1.1.1 1.9.9 2.4 1.9.7 1.3 1.4 2.7 2.8 3.6 1.4.9 3.1 1.2 4.7.8" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M11.8 8.4c.7-1.3 1.8-2.2 3.2-2.4-.5 1-.7 1.9-.5 2.9" stroke="#F29111" stroke-width="1.8" stroke-linecap="round"/><circle cx="7.4" cy="10.4" r=".9" fill="#F29111"/></svg>'
  },
  {
    name: 'MongoDB',
    bg: '#003D29',
    pos: [2, 2],
    svg: '<svg viewBox="0 0 24 24"><path fill="#00ED64" d="M12 2.2S7.4 6.6 7.4 12.6c0 4.2 2.8 7 4.3 8.1l.3 1.5h.6l.3-1.5c1.5-1.1 4.3-3.9 4.3-8.1C17.2 6.6 12 2.2 12 2.2Z"/><path fill="#00684A" d="M12 2.2v18.5l.6.1.3-1.5c1.5-1.1 4.3-3.9 4.3-8.1C17.2 6.6 12 2.2 12 2.2Z"/></svg>'
  },
  {
    name: 'PostgreSQL',
    bg: '#1E293B',
    pos: [3, 2],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#8AB4F8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.2 6.8c-.8-2.4-2.8-3.8-5.2-3.8-3.4 0-6 2.5-6 6 0 2.5 1.1 4.4 2.5 5.4v3.4c0 1.1.8 1.9 1.8 1.9s1.7-.7 1.7-1.7v-2.6c.5.1 1 .1 1.5.1 2.8 0 5.1-2.2 5.1-5.2 0-1.3-.5-2.6-1.4-3.5Z"/><path d="M14.2 15.2c1.2 1.2 2.9 1.7 4.4.8.7-.4 1.1-1.1 1-1.8"/><circle cx="10.2" cy="8.7" r=".9" fill="#8AB4F8" stroke="none"/><path d="M6.2 7.4C4.7 8 3.8 9.4 4 11.2c.2 1.6 1.3 2.6 2.5 2.7"/></svg>'
  },
  {
    name: 'Supabase',
    bg: '#1E293B',
    pos: [4, 2],
    svg: '<svg viewBox="0 0 24 24"><path fill="#3ECF8E" d="M13.5 21.1c-.6.7-1.8.3-1.8-.6v-7.2h7.6c1.2 0 1.9 1.4 1.1 2.3l-6.9 5.5Z"/><path fill="#249361" d="M10.5 2.9c.6-.7 1.8-.3 1.8.6v7.2H4.7c-1.2 0-1.9-1.4-1.1-2.3l6.9-5.5Z"/></svg>'
  },
  // Row 3
  {
    name: 'Excel',
    bg: '#217346',
    pos: [0, 3],
    svg: '<svg viewBox="0 0 24 24"><rect x="9" y="4" width="11" height="16" rx="1.5" fill="#185C37"/><rect x="3" y="6.5" width="10" height="11" rx="1.5" fill="#33C481"/><path stroke="#fff" stroke-width="1.8" stroke-linecap="round" d="m6 9.5 4 5m0-5-4 5"/></svg>'
  },
  {
    name: 'Power BI',
    bg: '#18181B',
    pos: [1, 3],
    svg: '<svg viewBox="0 0 24 24"><rect x="13" y="3" width="6.2" height="18" rx="1.5" fill="#E6AD10"/><rect x="8.8" y="7.2" width="6.2" height="13.8" rx="1.5" fill="#F2C811"/><rect x="4.8" y="11.4" width="6.2" height="9.6" rx="1.5" fill="#F9E589"/></svg>'
  },
  {
    name: 'Git',
    bg: '#F05032',
    pos: [2, 3],
    svg: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M21.6 11.2 12.8 2.4a1.2 1.2 0 0 0-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 0 1 1.8 1.8l2.2 2.2a1.4 1.4 0 1 1-.8.8l-2-2v5.3a1.4 1.4 0 1 1-1.2 0V9.3a1.4 1.4 0 0 1-.8-1.8L8.4 5.2l-6 6a1.2 1.2 0 0 0 0 1.7l8.8 8.8a1.2 1.2 0 0 0 1.7 0l8.7-8.7a1.2 1.2 0 0 0 0-1.8Z"/></svg>'
  },
  {
    name: 'GitHub',
    bg: '#181717',
    pos: [3, 3],
    svg: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/></svg>'
  },
  {
    name: 'VS Code',
    bg: '#1E293B',
    pos: [4, 3],
    svg: '<svg viewBox="0 0 24 24"><path fill="#007ACC" d="M17.5 2.5 9.2 10.2 5.3 7.2 3.5 8.2v7.6l1.8 1 3.9-3 8.3 7.7 3-1.5V4l-3-1.5Zm0 4.3v10.4L11.8 12l5.7-5.2Z"/></svg>'
  },
  // Row 4
  {
    name: 'Figma',
    bg: '#1E293B',
    pos: [0, 4],
    svg: '<svg viewBox="0 0 24 24"><path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6Z"/><path fill="#FF7262" d="M12 3h3.5a3 3 0 1 1 0 6H12V3Z"/><path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6Z"/><path fill="#1ABCFE" d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z"/><path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z"/></svg>'
  },
  {
    name: 'Postman',
    bg: '#FF6C37',
    pos: [1, 4],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><path d="m10.5 13.5 5-5M15.5 8.5l-1 4-4-3 5-1Z" fill="#fff"/></svg>'
  },
  {
    name: 'Vercel',
    bg: '#1E293B',
    pos: [2, 4],
    svg: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 4.5 20.5 19h-17L12 4.5Z"/></svg>'
  },
  {
    name: 'Netlify',
    bg: '#1E293B',
    pos: [3, 4],
    svg: '<svg viewBox="0 0 24 24"><path fill="#00C7B7" d="M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z"/><path stroke="#1E293B" stroke-width="1.4" d="M6.5 12h11M12 6.5v11"/></svg>'
  },
  {
    name: 'Cloudflare',
    bg: '#1E293B',
    pos: [4, 4],
    svg: '<svg viewBox="0 0 24 24"><path fill="#F38020" d="M17.6 16.5H6.4a3.2 3.2 0 0 1-.4-6.4 4.8 4.8 0 0 1 9.2-1.2 3.6 3.6 0 0 1 2.4 7.6Z"/></svg>'
  }
];

// Groups shown in the sorted ("Tidy up") layout, matching the `stack --list` screenshot
const TOOLKIT_GROUPS = [
  { title: 'Languages & Frontend', tools: ['JavaScript', 'TypeScript', 'React', 'HTML5', 'CSS3', 'Tailwind', 'Bootstrap', 'Python'] },
  { title: 'Backend, Data & Databases', tools: ['Node.js', 'PHP', 'Express', 'MySQL', 'MongoDB', 'PostgreSQL', 'Supabase', 'Excel', 'Power BI'] },
  { title: 'Tools & Workflow', tools: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'Vercel', 'Netlify', 'Cloudflare'] }
];

const TOOLKIT_EDGES = [
  { from: 'Figma', to: 'Tailwind', label: 'design' },
  { from: 'Tailwind', to: 'React', label: 'ui' },
  { from: 'TypeScript', to: 'React', label: 'types' },
  { from: 'React', to: 'Node.js', label: 'api' },
  { from: 'Node.js', to: 'Express', label: 'server' },
  { from: 'Express', to: 'PostgreSQL', label: 'sql' },
  { from: 'Python', to: 'Power BI', label: 'data' },
  { from: 'Git', to: 'GitHub', label: 'push' },
  { from: 'GitHub', to: 'Vercel', label: 'deploy' }
];

const TOOLKIT_STORY = [
  { text: 'It starts with UI/UX wireframes in Figma & VS Code.', tools: ['Figma', 'VS Code'] },
  { text: 'Layouts take shape with HTML5, CSS3, Tailwind & Bootstrap.', tools: ['HTML5', 'CSS3', 'Tailwind', 'Bootstrap'] },
  { text: 'Interactive screens run on JavaScript, TypeScript & React.', tools: ['JavaScript', 'TypeScript', 'React'] },
  { text: 'Backends & APIs power through Node.js, Express, PHP & Python.', tools: ['Node.js', 'Express', 'PHP', 'Python', 'Postman'] },
  { text: 'Data lives in PostgreSQL, MySQL, MongoDB & Supabase, analyzed in Excel & Power BI.', tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Excel', 'Power BI'] },
  { text: 'Versioned with Git & GitHub, shipped via Vercel, Netlify & Cloudflare.', tools: ['Git', 'GitHub', 'Vercel', 'Netlify', 'Cloudflare'] }
];

const WORK_EXPERIENCE = [
  {
    role: 'Software Development Intern',
    company: 'Gilla Africa',
    location: 'Ghana',
    period: 'Aug 2026 - Oct 2026',
    logo: 'assets/images/gilla-logo.png',
    initials: 'GA'
  },
  {
    role: 'IT Intern',
    company: 'ADB',
    location: 'Ghana',
    period: 'Nov 2025 - Dec 2025',
    logo: 'assets/images/adb-logo.png',
    initials: 'ADB'
  },
  {
    role: 'Software Development Intern',
    company: 'Ikolilu',
    location: 'Ghana',
    period: 'Oct 2024 - Dec 2024',
    logo: 'assets/images/ikolilu-logo.png',
    initials: 'IK'
  },
  {
    role: 'Info. Tech Teacher',
    company: 'Life Shepherd College',
    location: 'Ghana',
    period: '2021 - Present',
    logo: 'assets/images/lsic.jpg',
    initials: 'LS'
  }
];

function buildWorkSheet(jobs) {
  const rows = jobs.map((job) => `
    <li class="xp-row">
      <span class="xp-logo" data-initials="${job.initials}">
        <img src="${job.logo}" alt="" onerror="this.parentElement.textContent = this.parentElement.dataset.initials" />
      </span>
      <div class="xp-text">
        <strong>${job.role} at ${job.company}</strong>
        <span>${[job.location, job.period].filter(Boolean).join(', ')}</span>
      </div>
    </li>
  `).join('');

  return `
    <div class="paper-sheet xp-sheet">
      <h2 class="xp-title">Work Experience</h2>
      <ul class="xp-list">${rows}</ul>
    </div>
  `;
}

const ABOUT_TABS = {
  overview: {
    kicker: '01 · Overview',
    title: 'Joel Baiden-Amissah',
    preview: 'Full-Stack Web Developer & Data Analytics Enthusiast based in Accra, Ghana.',
    html: `
      <div class="paper-sheet">
        <div>
          <div class="paper-overview-top">
            <img class="paper-overview-photo" src="assets/images/profile.jpg" alt="Joel Baiden-Amissah" />
            <div>
              <h2 class="paper-sheet-title">Hi, I’m Joel Baiden-Amissah</h2>
              <p>Full-Stack Developer &amp; Data Analyst based in Accra, Ghana.</p>
            </div>
          </div>
          <p>I design and build full-stack web apps and data systems — from database architecture (PostgreSQL, Neo4j, MongoDB) and RAG retrieval engines to React frontends and Power BI dashboards.</p>
          <p>Open to new engineering roles, data analytics opportunities, and freelance product builds.</p>
        </div>
        <div class="about-social-row" aria-label="Connect with Joel">
          <a class="about-social-icon-btn" href="mailto:baidenamissahjoel@gmail.com" aria-label="Email" title="Email">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          </a>
          <a class="about-social-icon-btn" href="https://github.com/darnjoel" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/></svg>
          </a>
          <a class="about-social-icon-btn" href="https://wa.me/233202033492" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>
          </a>
          <a class="about-social-icon-btn" href="tel:+233202033492" aria-label="Phone" title="Phone">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </a>
        </div>
      </div>
    `
  },
  work: {
    kicker: '02 · Work Experience',
    title: 'Work Experience',
    preview: 'Gilla Africa, ADB, Ikolilu & Life Shepherd College.',
    html: buildWorkSheet(WORK_EXPERIENCE)
  },
  journey: {
    kicker: '03 · Journey',
    title: 'My Journey into Tech',
    preview: 'From teaching ICT fundamentals to building RAG knowledge engines and BI dashboards.',
    html: `
      <div class="paper-sheet">
        <div>
          <h2 class="paper-sheet-title paper-sheet-title--center">Journey</h2>
          <p>My path began in the classroom teaching ICT at Life Shepherd College. Breaking down technical concepts for young learners made me fall in love with clarity and thoughtful design.</p>
          <p>During my internships at Ikolilu Ghana and Gilla Africa, I moved into production software engineering — shipping parent portal mobile deep-links, full-stack features, and school deployment tools.</p>
          <p>Alongside my BSc at UMaT, I’ve focused on enterprise data systems: combining Neo4j knowledge graphs with PostgreSQL for Retrieval-Augmented Generation (RAG) and building Power BI analytics dashboards.</p>
        </div>
      </div>
    `
  },
  academics: {
    kicker: '04 · Academics',
    title: 'Academics',
    preview: 'University of Mines and Technology — BSc. Information Systems and Technology.',
    html: `
      <div class="paper-sheet">
        <h2 class="paper-sheet-title paper-sheet-title--center">Academics</h2>
        <div class="paper-academics-center">
          <img class="paper-umat-logo" src="assets/images/umat-logo.jpg" alt="University of Mines and Technology logo" />
          <div class="paper-umat-title">University of Mines and Technology (UMaT)</div>
          <div class="paper-umat-degree">BSc. Information Systems and Technology</div>
          <div class="paper-umat-meta">2023 – 2026 · Tarkwa, Ghana</div>
        </div>
      </div>
    `
  },
  tools: {
    kicker: '05 · Tools',
    title: 'Design & Engineering Toolkit',
    preview: 'Interactive icon tiles — grab, throw, scatter, tidy up, or inspect workflow.',
    isToolkit: true,
    html: `
      <section class="toolkit-board" id="toolkitBoard" aria-label="Engineering toolkit">
        <canvas class="toolkit-dots" aria-hidden="true"></canvas>
        <svg class="toolkit-edges" id="toolkitEdges" aria-hidden="true"></svg>
        <p class="toolkit-hint">
          <strong>Engineering Toolkit</strong>
          <span id="toolkitModeHint">Grab one and throw it</span>
        </p>
        <div id="toolkitGrid"></div>
        <div id="toolkitStory" class="toolkit-story" hidden>
          <p id="toolkitStoryText" aria-live="polite"></p>
          <div id="toolkitSteps" class="toolkit-steps"></div>
        </div>
        <div class="toolkit-bar" role="group" aria-label="Toolkit controls">
          <button type="button" id="toolkitTidyBtn" aria-pressed="false">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            Tidy up
          </button>
          <button type="button" id="toolkitScatterBtn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>
            Scatter
          </button>
          <button type="button" id="toolkitFlowBtn" aria-pressed="false">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5" cy="18" r="3"/><path d="M8 18h4a4 4 0 0 0 4-4v-4a4 4 0 0 1 4-4h1"/><polyline points="18 3 21 6 18 9"/></svg>
            Workflow
          </button>
        </div>
      </section>
    `
  }
};

/* ==========================================================================
   WEB AUDIO SYNTHESIZER (Matches reference paper slide, pop & UI tap sounds)
   ========================================================================== */
let sharedAudioCtx = null;

function ensureAudioCtx() {
  try {
    if (!sharedAudioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      sharedAudioCtx = new Ctx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function playPaperSlideSound() {
  try {
    const ctx = ensureAudioCtx();
    if (!ctx || ctx.state !== 'running') return;
    const dur = 0.16;
    const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 0.9;
    filter.frequency.setValueAtTime(2000, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(450, ctx.currentTime + dur);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1e-4, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  } catch {}
}

function playPaperPopSound() {
  playPaperSlideSound();
  try {
    const ctx = ensureAudioCtx();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(58, now + 0.14);

    gain.gain.setValueAtTime(1e-4, now);
    gain.gain.exponentialRampToValueAtTime(0.38, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  } catch {}
}

function playSoftTapSound() {
  try {
    const ctx = ensureAudioCtx();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);

    gain.gain.setValueAtTime(1e-4, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  } catch {}
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initSplashScreen();
  initAllFluidCanvases();
  initTaglineCycler();
  initRollLinks();
  initMobileMore();
  initGitHubHeatmap();
  renderMobileGrid();
  renderWebGrid();
  renderStoreCarousel();
  renderSnapsGrid();
  initAboutView();
  initDockNavigation();
  initProjectOverlay();
  initTiltCards();
  initComponents();
});

/* ==========================================================================
   1. SPLASH SCREEN (Ink reveal + rocket pop + avatar fly-to-sidebar morph)
   ========================================================================== */
function initSplashScreen() {
  const screen = document.getElementById('loadingScreen');
  const stage = document.getElementById('loadingAvatarStage');
  const sigText = document.getElementById('loadingSignatureText');
  const sigWrap = document.getElementById('loadingSignature');
  const rocket = document.getElementById('loadingRocket');
  if (!screen) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    screen.remove();
    return;
  }

  const prevHtmlOverflow = document.documentElement.style.overflow;
  const prevBodyOverflow = document.body.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';

  const unlockScroll = () => {
    document.documentElement.style.overflow = prevHtmlOverflow;
    document.body.style.overflow = prevBodyOverflow;
  };

  const duration = 1400;
  const start = performance.now();

  const finish = () => {
    // 1. Pop rocket & center signature on small screens
    if (rocket && sigWrap && sigText) {
      rocket.hidden = false;
      sigWrap.style.setProperty('--rocket-shift', `${-(sigText.offsetWidth + 14) / 2}px`);
      sigWrap.classList.add('is-centering-rocket');
    }

    // 2. Morph avatar directly onto sidebar avatar position & fade screen
    setTimeout(() => {
      const targetAvatar = document.querySelector('.profile-avatar');
      if (targetAvatar && stage) {
        const dst = targetAvatar.getBoundingClientRect();
        const src = stage.getBoundingClientRect();
        if (dst.width > 0 && src.width > 0) {
          const dx = dst.left + dst.width / 2 - (src.left + src.width / 2);
          const dy = dst.top + dst.height / 2 - (src.top + src.height / 2);
          const sc = dst.width / src.width;
          stage.style.transition = 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)';
          stage.style.transform = `translate(${dx}px, ${dy}px) scale(${sc})`;
        }
      }
      sigWrap?.classList.add('is-fading');
      screen.classList.add('is-exiting');
      setTimeout(() => {
        unlockScroll();
        screen.remove();
      }, 740);
    }, 600);
  };

  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    if (sigText) sigText.style.setProperty('--ink', `${(eased * 112 - 6).toFixed(2)}%`);
    if (stage) stage.style.setProperty('--light-progress', `${(18 + eased * 64).toFixed(1)}%`);

    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(finish, 260);
    }
  };

  requestAnimationFrame(tick);
}

/* ==========================================================================
   2. MARBLE FLUID WEBGL BACKGROUND (Exact reference shader)
   ========================================================================== */
function initAllFluidCanvases() {
  ['fluidBg', 'fluidBgSnaps', 'fluidBgAbout'].forEach((id) => {
    const canvas = document.getElementById(id);
    if (canvas) initMarbleShader(canvas);
  });
}

function initMarbleShader(canvas) {
  const gl = canvas.getContext('webgl') || canvas.getContext('webgl2');
  if (!gl) return;

  const vs = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const fs = `
    precision highp float;
    varying vec2 vUv;
    uniform vec2 uRes;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uHover;
    uniform vec2 uVel;
    uniform float uAniso;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
      for (int i = 0; i < 6; i++) {
        v += a * noise(p);
        p = rot * p * 2.01;
        a *= 0.52;
      }
      return v;
    }

    float fluid(vec2 p) {
      float t = uTime;
      vec2 q = vec2(
        fbm(p + vec2(0.00, 0.00) + t * 0.052),
        fbm(p + vec2(5.20, 1.30) + t * 0.042)
      );
      vec2 r = vec2(
        fbm(p + 6.6 * q + vec2(1.70, 9.20) + t * 0.074),
        fbm(p + 6.6 * q + vec2(8.30, 2.80) + t * 0.060)
      );
      return fbm(p + 5.8 * r);
    }

    vec3 pal(float t) {
      t = clamp(t, 0.0, 1.0);
      t = t * t * (3.0 - 2.0 * t);

      vec3 white     = vec3(0.969, 0.965, 0.984);
      vec3 blueGrey  = vec3(0.804, 0.827, 0.902);
      vec3 warmBeige = vec3(0.925, 0.890, 0.847);
      vec3 deepBlue  = vec3(0.663, 0.706, 0.851);

      float drift = 0.5 + 0.5 * sin(uTime * 0.05);
      vec3 midA = mix(blueGrey, warmBeige, drift);
      vec3 midB = mix(warmBeige, deepBlue, drift);

      vec3 c0 = white;
      vec3 c1 = mix(white, midA, 0.58);
      vec3 c2 = mix(white, midB, 0.64);
      vec3 c3 = mix(white, deepBlue, 0.44);

      if (t < 0.33) return mix(c0, c1, t / 0.33);
      if (t < 0.66) return mix(c1, c2, (t - 0.33) / 0.33);
      return mix(c2, c3, (t - 0.66) / 0.34);
    }

    void main() {
      float aspect = uRes.x / max(uRes.y, 1.0);
      vec2 uv = vUv;
      vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 2.2;

      vec2 mUv = vec2(uMouse.x - 0.5, -(uMouse.y - 0.5)) * vec2(aspect, 1.0) * 2.2;
      vec2 diff = p - mUv;
      float dist = length(diff);

      vec2 vel = vec2(uVel.x * aspect, -uVel.y) * 2.2;
      vec2 travel = vel / (length(vel) + 0.0001);
      float along = dot(diff, travel);
      float across = length(diff - along * travel);
      float reach = along > 0.0 ? 0.65 : 2.10;
      float dAniso = length(vec2(across, along / reach));
      float dEff = mix(dist, dAniso, uAniso);

      float falloff = 0.0;
      if (dEff < 0.55) {
        float t = 1.0 - dEff / 0.55;
        falloff = t * t * (3.0 - 2.0 * t);
      }

      vec2 dir = diff / max(dist, 0.001);
      float bow = 1.0 + 0.9 * uAniso * clamp(along / 0.55, 0.0, 1.0);
      p -= dir * 0.22 * falloff * bow * uHover;

      float f = smoothstep(0.08, 0.92, fluid(p * 1.05));
      vec3 col = pal(f);

      float leftFade = smoothstep(0.0, 0.45, uv.x);
      col = mix(vec3(0.969, 0.965, 0.984), col, leftFade * 0.5 + 0.5);

      float verticalFade = smoothstep(0.0, 0.6, uv.y);
      col = mix(vec3(0.969, 0.965, 0.984), col, verticalFade);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uHover = gl.getUniformLocation(prog, 'uHover');
  const uVel = gl.getUniformLocation(prog, 'uVel');
  const uAniso = gl.getUniformLocation(prog, 'uAniso');

  let rect = canvas.getBoundingClientRect();
  const resize = () => {
    rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(rect.width));
    canvas.height = Math.max(1, Math.round(rect.height));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  window.addEventListener('resize', resize);

  const ptr = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, vx: 0, vy: 0, hover: 0, active: false };
  window.addEventListener('pointermove', (e) => {
    ptr.active = true;
    const nx = rect.width ? (e.clientX - rect.left) / rect.width : 0.5;
    const ny = rect.height ? (e.clientY - rect.top) / rect.height : 0.5;
    ptr.vx = (nx - ptr.tx) * 1.4;
    ptr.vy = (ny - ptr.ty) * 1.4;
    ptr.tx = nx;
    ptr.ty = ny;
  });
  document.documentElement.addEventListener('pointerleave', () => {
    ptr.active = false;
  });

  const draw = (t) => {
    if (canvas.offsetWidth > 0) {
      ptr.hover += ((ptr.active ? 1 : 0) - ptr.hover) * 0.1;
      ptr.x += (ptr.tx - ptr.x) * 0.1;
      ptr.y += (ptr.ty - ptr.y) * 0.1;
      ptr.vx *= 0.92;
      ptr.vy *= 0.92;
      const aniso = Math.min(Math.hypot(ptr.vx, ptr.vy) / 0.4, 1);

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t * 0.001);
      gl.uniform2f(uMouse, ptr.x, ptr.y);
      gl.uniform1f(uHover, ptr.hover);
      gl.uniform2f(uVel, ptr.vx, ptr.vy);
      gl.uniform1f(uAniso, aniso);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

/* ==========================================================================
   3. TAGLINE CYCLER, ROLL LINKS & MOBILE MORE
   ========================================================================== */
function initTaglineCycler() {
  const stage = document.getElementById('taglineStage');
  if (!stage) return;

  const makePhrase = (words, phase) => {
    const el = document.createElement('span');
    el.className = `tagline-phrase tagline-phrase--${phase}`;
    el.setAttribute('aria-hidden', 'true');
    let idx = 0;
    words.forEach(([word, style], wi) => {
      const wSpan = document.createElement('span');
      wSpan.className = `tagline-word tagline-word--${style}`;
      [...word].forEach((ch) => {
        const cSpan = document.createElement('span');
        cSpan.className = 'tagline-char';
        cSpan.style.setProperty('--i', idx++);
        cSpan.textContent = ch;
        wSpan.appendChild(cSpan);
      });
      el.appendChild(wSpan);
      if (wi < words.length - 1) {
        const sp = document.createElement('span');
        sp.className = 'tagline-space';
        sp.textContent = ' ';
        el.appendChild(sp);
      }
    });
    return el;
  };

  let current = 0;
  stage.appendChild(makePhrase(TAGLINES[0], 'in'));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  setInterval(() => {
    if (document.hidden) return;
    const prev = current;
    current = (current + 1) % TAGLINES.length;
    stage.innerHTML = '';
    stage.appendChild(makePhrase(TAGLINES[prev], 'out'));
    stage.appendChild(makePhrase(TAGLINES[current], 'in'));
  }, 2800);
}

function initRollLinks() {
  document.querySelectorAll('.roll-link').forEach((el) => {
    const text = el.textContent.trim();
    if (!text) return;
    const wrap = document.createElement('span');
    wrap.className = 'roll';
    [...text].forEach((ch, i) => {
      const charWrap = document.createElement('span');
      charWrap.className = 'roll-char';
      charWrap.style.setProperty('--i', i);
      const top = document.createElement('span');
      top.className = 'roll-top';
      top.textContent = ch === ' ' ? '\u00A0' : ch;
      const bot = document.createElement('span');
      bot.className = 'roll-bottom';
      bot.setAttribute('aria-hidden', 'true');
      bot.textContent = ch === ' ' ? '\u00A0' : ch;
      charWrap.append(top, bot);
      wrap.appendChild(charWrap);
    });
    el.textContent = '';
    el.appendChild(wrap);
  });
}

function initMobileMore() {
  const btn = document.getElementById('profileMoreToggle');
  const drawer = document.getElementById('profile-more');
  if (!btn || !drawer) return;
  btn.addEventListener('click', () => {
    const open = drawer.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Show less' : 'Show more';
  });
}

/* ==========================================================================
   4. GITHUB CONTRIBUTION HEATMAP
   ========================================================================== */
function initGitHubHeatmap() {
  const svg = document.getElementById('ghHeatmapGrid');
  const caption = document.getElementById('ghHeatmapCaption');
  if (!svg) return;

  const weeksCount = 52;
  const cell = 6;
  const gap = 2;
  svg.setAttribute('viewBox', `0 0 ${weeksCount * (cell + gap) - gap} ${7 * (cell + gap) - gap}`);

  const renderGrid = (weeks, totalText) => {
    svg.innerHTML = '';
    weeks.forEach((week, wi) => {
      week.forEach((day, di) => {
        if (!day) return;
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', wi * (cell + gap));
        rect.setAttribute('y', di * (cell + gap));
        rect.setAttribute('width', cell);
        rect.setAttribute('height', cell);
        rect.setAttribute('rx', 2.5);
        rect.setAttribute('class', `gh-l${day.level}`);
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
        title.textContent = day.label;
        rect.appendChild(title);
        svg.appendChild(rect);
      });
    });
    if (caption && totalText) caption.textContent = totalText;
  };

  const fallback = [];
  for (let w = 0; w < weeksCount; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) {
      const seed = (w * 17 + d * 31) % 11;
      const level = seed < 4 ? 0 : seed < 7 ? 1 : seed < 9 ? 2 : seed === 9 ? 3 : 4;
      col.push({ level, label: `GitHub activity · @${GITHUB_USERNAME}` });
    }
    fallback.push(col);
  }
  renderGrid(fallback, 'GitHub activity');

  fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`)
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((data) => {
      if (!data?.contributions?.length) return;
      const days = data.contributions.slice(-(weeksCount * 7));
      const weeks = [];
      for (let i = 0; i < days.length; i += 7) {
        weeks.push(
          days.slice(i, i + 7).map((d) => ({
            level: Math.min(4, Math.max(0, d.level || 0)),
            label: `${d.count} contribution${d.count === 1 ? '' : 's'} · ${d.date}`
          }))
        );
      }
      const total = data.total?.lastYear ?? days.reduce((s, d) => s + (d.count || 0), 0);
      renderGrid(weeks, `${total} contributions in the last year`);
    })
    .catch(() => {});
}

/* ==========================================================================
   5. RENDER GRIDS (MOBILE APPS, WEB APPS, STORE PREVIEWS, SNAPS)
   ========================================================================== */
function renderMobileGrid() {
  const grid = document.getElementById('mobileGrid');
  if (!grid) return;

  MOBILE_PROJECTS.forEach((proj) => {
    grid.appendChild(buildAppCard(proj, 'mobile'));
  });

  const emptyCount = Math.max(0, MOBILE_TARGET_SLOTS - MOBILE_PROJECTS.length);
  for (let i = 0; i < emptyCount; i++) {
    const empty = document.createElement('div');
    empty.className = 'project-card project-card--empty';
    empty.innerHTML = `
      <strong>Add Mobile App #${MOBILE_PROJECTS.length + i + 1}</strong>
      <span>Drop your mobile screenshot &amp; details into <code>MOBILE_PROJECTS</code> inside <code>assets/js/portfolio.js</code>.</span>
    `;
    grid.appendChild(empty);
  }
}

function renderWebGrid() {
  const grid = document.getElementById('webGrid');
  if (!grid) return;
  WEB_PROJECTS.forEach((proj) => {
    grid.appendChild(buildAppCard(proj, 'web'));
  });
}

/* --------------------------------------------------------------------------
   Demo videos: silent, looping, and only playing while on screen.

   Mobile-safe approach:
   - The <video> is inserted immediately (mobile browsers won't preload media,
     so waiting for `loadeddata` means the video would never appear).
   - The screenshot is used as the poster, so there is no blank flash.
   - Autoplay-friendly attributes (muted + playsinline) are set as real
     attributes, which iOS Safari requires.
   - An IntersectionObserver plays it when visible and pauses it when not.
   - If the file fails to load/decode, the original screenshot is restored.
   - If autoplay is blocked (e.g. iOS Low Power Mode), the first touch on the
     page starts every video that is currently on screen.
   -------------------------------------------------------------------------- */
const demoVideos = new Set();

function attachDemoVideo(slide, proj) {
  const target = slide.querySelector('.web-shot-frame img, .app-card-device > img, .phone-sim-screen');
  if (!target || !proj.video) return;

  const video = document.createElement('video');
  video.muted = true;
  video.defaultMuted = true;
  video.setAttribute('muted', '');
  video.loop = true;
  video.setAttribute('loop', '');
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
  video.disablePictureInPicture = true;
  video.setAttribute('disableremoteplayback', '');
  video.preload = 'auto';
  if (proj.image) video.poster = proj.image;
  video.setAttribute('aria-label', `${proj.name} demo`);
  video.className = target.closest('.app-card-device') ? 'demo-video demo-video--phone' : 'demo-video';
  video.src = proj.video;

  // If the file can't be loaded or decoded, put the original screenshot back.
  video.addEventListener('error', () => {
    if (video.isConnected) video.replaceWith(target);
    demoVideos.delete(video);
  }, { once: true });

  target.replaceWith(video);
  demoVideos.add(video);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    video.controls = true;
    video.addEventListener('click', (e) => e.stopPropagation());
    return;
  }

  new IntersectionObserver(([entry]) => {
    video.dataset.inView = entry.isIntersecting ? '1' : '0';
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.25 }).observe(video);
}

// Fallback for browsers that block autoplay until the user interacts
// (e.g. iOS Low Power Mode): the first touch starts any video on screen.
['touchstart', 'pointerdown', 'click'].forEach((evt) => {
  window.addEventListener(evt, () => {
    demoVideos.forEach((v) => {
      if (v.dataset.inView === '1' && v.paused) v.play().catch(() => {});
    });
  }, { passive: true, once: true });
});

function buildAppCard(proj, mode) {
  const wrapper = document.createElement('div');
  wrapper.className = 'project-card';

  const card = document.createElement('div');
  card.className = 'app-card';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Inspect ${proj.name}`);

  const screen = document.createElement('div');
  screen.className = 'app-card-screen';
  const track = document.createElement('div');
  track.className = 'app-card-track';

  const slide1 = document.createElement('div');
  slide1.className = 'app-card-slide';

  if (mode === 'web') {
    slide1.innerHTML = `
      <div class="web-shot-frame">
        <img src="${proj.image}" alt="${proj.name}" loading="lazy" />
      </div>
    `;
  } else if (proj.kind === 'phone') {
    slide1.innerHTML = `
      <div class="app-card-device">
        <div class="app-card-device-buttons"></div>
        <div class="phone-sim-screen">
          <div class="phone-sim-status"><span>9:41</span><span>5G · 100%</span></div>
          <div class="phone-sim-body">
            <div class="phone-sms-bubble">
              <span class="phone-sms-sender">Ikolilu Ghana</span>
              <p>Parent Portal update available. Tap below to open directly:</p>
              <span class="phone-sms-link">play.ikolilu.app/parent ↗</span>
            </div>
            <div class="phone-target-card is-launched">
              <div class="phone-app-badge">IK</div>
              <div>
                <strong>Ikolilu Parent Portal</strong>
                <span>Deep-link routed to Google Play</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    slide1.innerHTML = `
      <div class="app-card-device">
        <div class="app-card-device-buttons"></div>
        <img src="${proj.image}" alt="${proj.name}" loading="lazy" style="width:100%;aspect-ratio:390/844;object-fit:cover;border-radius:calc(var(--phone-w) * .149);display:block;" />
      </div>
    `;
  }

  if (proj.video) attachDemoVideo(slide1, proj);

  const slide2 = document.createElement('div');
  slide2.className = 'app-card-slide';
  slide2.innerHTML = `
    <div class="arch-slide">
      <span class="arch-slide-kicker">${proj.tag}</span>
      <h3 class="arch-slide-title">${proj.name}</h3>
      <ul class="arch-slide-list">
        ${proj.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>
      <div class="systems-meta-strip">
        ${proj.tech.map((t) => `<span class="systems-tag">${t}</span>`).join('')}
      </div>
    </div>
  `;

  track.append(slide1, slide2);
  screen.appendChild(track);
  card.appendChild(screen);

  let slideIdx = 0;
  const totalSlides = 2;

  const indicators = document.createElement('div');
  indicators.className = 'app-card-indicators';
  const dots = Array.from({ length: totalSlides }, (_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `app-card-dot${i === 0 ? ' is-active' : ''}`;
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      setSlide(i);
    });
    indicators.appendChild(dot);
    return dot;
  });

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'app-card-arrow app-card-arrow--previous';
  prevBtn.setAttribute('aria-label', 'Previous slide');
  prevBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m15 18-6-6 6-6"/></svg>';
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setSlide((slideIdx - 1 + totalSlides) % totalSlides);
  });

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'app-card-arrow app-card-arrow--next';
  nextBtn.setAttribute('aria-label', 'Next slide');
  nextBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 18 6-6-6-6"/></svg>';
  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setSlide((slideIdx + 1) % totalSlides);
  });

  const setSlide = (idx) => {
    slideIdx = idx;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
  };

  // Horizontal touch/pointer swipe support
  let swipeStartX = 0;
  let swiped = false;
  screen.addEventListener('pointerdown', (e) => {
    swipeStartX = e.clientX;
    swiped = false;
  });
  screen.addEventListener('pointerup', (e) => {
    const dx = e.clientX - swipeStartX;
    if (Math.abs(dx) > 42) {
      swiped = true;
      setSlide((slideIdx + (dx < 0 ? 1 : -1) + totalSlides) % totalSlides);
    }
  });

  const hint = document.createElement('span');
  hint.className = 'app-card-case-study-hint';
  hint.textContent = 'View case study';

  const overlay = document.createElement('div');
  overlay.className = 'app-card-overlay';
  const liveLinkHtml = proj.liveUrl
    ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" aria-label="Website">
         <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
         <span class="app-card-link-tooltip">Website</span>
       </a>`
    : '';

  overlay.innerHTML = `
    <div class="app-card-footer">
      <div class="app-card-overlay-head">
        <div class="app-card-logo" style="background:${proj.accent};">${proj.badge}</div>
        <div class="app-card-overlay-text">
          <h3 class="app-card-name">${proj.name}</h3>
          <p class="app-card-desc">${proj.shortDesc}</p>
        </div>
      </div>
      <div class="app-card-links">
        ${liveLinkHtml}
        <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
          <span class="app-card-link-tooltip">GitHub</span>
        </a>
      </div>
    </div>
  `;

  overlay.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', (e) => e.stopPropagation());
  });

  card.addEventListener('click', () => {
    if (swiped) return;
    openProjectOverlay(proj, slideIdx);
  });
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectOverlay(proj, slideIdx);
    }
  });

  card.append(indicators, prevBtn, nextBtn, hint, overlay);
  wrapper.appendChild(card);
  return wrapper;
}

function renderStoreCarousel() {
  const track = document.getElementById('storeTrack');
  if (!track) return;

  STORE_PREVIEWS.forEach((item) => {
    const fig = document.createElement('figure');
    fig.className = 'store-slide-card';
    fig.innerHTML = `
      <div class="store-slide-media">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
      </div>
      <figcaption class="store-slide-caption">${item.title}</figcaption>
    `;
    track.appendChild(fig);
  });

  document.getElementById('storePrevBtn')?.addEventListener('click', () => {
    track.scrollBy({ left: -track.clientWidth * 0.72, behavior: 'smooth' });
  });
  document.getElementById('storeNextBtn')?.addEventListener('click', () => {
    track.scrollBy({ left: track.clientWidth * 0.72, behavior: 'smooth' });
  });
}

function renderSnapsGrid() {
  const grid = document.getElementById('snapsGrid');
  const storeWrap = document.getElementById('snapsStoreCarousel');
  const storeTrack = document.getElementById('snapsStoreTrack');
  const titleEl = document.getElementById('snapsPageTitle');
  const subEl = document.getElementById('snapsPageSub');
  const subTabs = document.querySelectorAll('.snaps-subtab');
  if (!grid) return;

  SNAPS.forEach((item) => {
    const fig = document.createElement('figure');
    fig.className = 'snap-card';
    fig.innerHTML = `
      <img src="${item.image}" alt="${item.title}" loading="lazy" />
      <figcaption>${item.title}</figcaption>
    `;
    grid.appendChild(fig);
  });

  if (storeTrack) {
    STORE_PREVIEWS.forEach((item) => {
      const fig = document.createElement('figure');
      fig.className = 'store-slide-card';
      fig.innerHTML = `
        <div class="store-slide-media">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
        </div>
        <figcaption class="store-slide-caption">${item.title}</figcaption>
      `;
      storeTrack.appendChild(fig);
    });
    document.getElementById('snapsStorePrev')?.addEventListener('click', () => {
      storeTrack.scrollBy({ left: -storeTrack.clientWidth * 0.72, behavior: 'smooth' });
    });
    document.getElementById('snapsStoreNext')?.addEventListener('click', () => {
      storeTrack.scrollBy({ left: storeTrack.clientWidth * 0.72, behavior: 'smooth' });
    });
  }

  subTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.snapsTab;
      subTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (mode === 'snaps') {
        grid.hidden = false;
        if (storeWrap) storeWrap.hidden = true;
        if (titleEl) titleEl.textContent = 'design snaps';
        if (subEl) subEl.textContent = 'Visual explorations & creative snippets';
      } else {
        grid.hidden = true;
        if (storeWrap) storeWrap.hidden = false;
        if (titleEl) titleEl.textContent = 'App Store Screenshots';
        if (subEl) subEl.textContent = 'Product preview carousel';
      }
    });
  });
}

let triggerAboutEnter = () => {};

function initAboutView() {
  const stage = document.getElementById('aboutStage');
  const deck = document.getElementById('aboutPaperDeck');
  const tabs = document.querySelectorAll('.about-tab');
  const modal = document.getElementById('aboutModal');
  const modalWrap = document.getElementById('aboutModalPaperWrap');
  const modalPaper = document.getElementById('aboutModalPaper');
  const modalTilt = document.getElementById('aboutModalTilt');
  const modalClose = document.getElementById('aboutModalClose');
  const typingEl = document.getElementById('aboutTypingWord');
  const panel = document.getElementById('aboutPanel');
  const inkLayer = document.getElementById('aboutInkLayer');
  const noteLabel = document.getElementById('aboutNoteLabel');
  const noteClear = document.getElementById('aboutNoteClear');
  const noteSend = document.getElementById('aboutNoteSend');
  const noteStatus = document.getElementById('aboutNoteStatus');
  if (!stage || !deck) return;

  // 1) Multilingual typing greeting loop (Hello, Hola, Bonjour, Hallo, Ciao, こんにちは, مرحبا)
  if (typingEl) {
    const words = ['Hello', 'Hola', 'Bonjour', 'Hallo', 'Ciao', 'こんにちは', 'مرحبا'];
    let wi = 0;
    let ci = 0;
    let phase = 'typing';
    const stepTyping = () => {
      const target = words[wi];
      if (phase === 'typing') {
        ci++;
        typingEl.textContent = target.slice(0, ci);
        if (ci >= target.length) {
          phase = 'pause';
          setTimeout(stepTyping, 2000);
          return;
        }
        setTimeout(stepTyping, 60);
      } else if (phase === 'pause') {
        phase = 'deleting';
        setTimeout(stepTyping, 35);
      } else {
        ci--;
        typingEl.textContent = target.slice(0, ci);
        if (ci <= 0) {
          wi = (wi + 1) % words.length;
          phase = 'typing';
          setTimeout(stepTyping, 200);
          return;
        }
        setTimeout(stepTyping, 35);
      }
    };
    stepTyping();
  }

  // 2) Interactive handwriting ink layer on blank About page
  if (panel && inkLayer) {
    let strokes = [];
    let activePath = null;
    let currentD = '';

    const toSvgCoords = (e) => {
      const r = inkLayer.getBoundingClientRect();
      const x = ((e.clientX - r.left) / Math.max(r.width, 1)) * 1000;
      const y = ((e.clientY - r.top) / Math.max(r.height, 1)) * 1000;
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    };

    const syncHint = () => {
      const has = strokes.length > 0;
      if (noteLabel) noteLabel.textContent = has ? 'Your handwritten note' : 'Write a note anywhere on the blank page';
      if (noteClear) noteClear.hidden = !has;
      if (noteSend) noteSend.hidden = !has;
    };

    panel.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a, .about-paper, .about-tabs, .about-note-hint')) return;
      panel.classList.add('is-writing');
      currentD = `M ${toSvgCoords(e)}`;
      activePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      activePath.setAttribute('d', currentD);
      inkLayer.appendChild(activePath);
      if (noteStatus) noteStatus.textContent = '';
    });

    panel.addEventListener('pointermove', (e) => {
      if (!activePath) return;
      currentD += ` L ${toSvgCoords(e)}`;
      activePath.setAttribute('d', currentD);
    });

    const endStroke = () => {
      if (!activePath) return;
      panel.classList.remove('is-writing');
      strokes.push(currentD);
      activePath = null;
      syncHint();
    };
    panel.addEventListener('pointerup', endStroke);
    panel.addEventListener('pointercancel', endStroke);

    noteClear?.addEventListener('click', () => {
      strokes = [];
      inkLayer.innerHTML = '';
      if (noteStatus) noteStatus.textContent = '';
      syncHint();
    });

    noteSend?.addEventListener('click', () => {
      const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" style="background:#f4f3f8;">${strokes
        .map((d) => `<path d="${d}" fill="none" stroke="#111116" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`)
        .join('')}</svg>`;
      const blob = new Blob([svgMarkup], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'note-for-joel.svg';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (noteStatus) noteStatus.textContent = 'Note saved! Attach or email it to baidenamissahjoel@gmail.com.';
    });
  }

  // 3) Stacked Interactive Paper Deck + Box Drop-in + Arc Close + Toolkit Physics
  let order = [...ABOUT_ORDER];
  let landed = new Set();
  let liftingId = null;
  let openId = null;
  let closingModal = false;
  let dropTimers = [];

  const stackOffsets = [
    { x: 0, y: 120, rot: -2 },
    { x: 14, y: 100, rot: 4 },
    { x: -17, y: 80, rot: -7 },
    { x: 21, y: 62, rot: 8 },
    { x: -24, y: 45, rot: -10 }
  ];
  const jitterMap = Object.fromEntries(
    ABOUT_ORDER.map((k) => [k, { x: (Math.random() - 0.5) * 24, y: (Math.random() - 0.5) * 14, rot: (Math.random() - 0.5) * 7 }])
  );

  const shakeAboutStage = (targetKey) => {
    const bounce = (el, amp, ms) => {
      el?.animate(
        [
          { translate: '0 0' },
          { translate: `0 ${amp}px`, offset: 0.2 },
          { translate: `0 ${-amp * 0.4}px`, offset: 0.55 },
          { translate: '0 0' }
        ],
        { duration: ms, easing: 'ease-out' }
      );
    };
    bounce(stage.querySelector('.about-box'), 7, 420);
    deck.querySelectorAll('.about-paper').forEach((p, idx) => {
      bounce(p, p.dataset.paper === targetKey ? 10 : 6 + (idx % 3), 460);
    });
  };

  let toolkitCleanup = null;

  const bindToolkitTiles = () => {
    toolkitCleanup?.();
    toolkitCleanup = null;

    const board = document.getElementById('toolkitBoard');
    const grid = document.getElementById('toolkitGrid');
    const edgesSvg = document.getElementById('toolkitEdges');
    const dotsCanvas = board?.querySelector('.toolkit-dots');
    const hint = document.getElementById('toolkitModeHint');
    const tidyBtn = document.getElementById('toolkitTidyBtn');
    const scatterBtn = document.getElementById('toolkitScatterBtn');
    const flowBtn = document.getElementById('toolkitFlowBtn');
    const storyWrap = document.getElementById('toolkitStory');
    const storyText = document.getElementById('toolkitStoryText');
    const stepsWrap = document.getElementById('toolkitSteps');
    if (!board || !grid || !edgesSvg || !dotsCanvas) return;

    // Build icon-only tiles (no name labels). The name stays in aria-label for screen readers.
    grid.innerHTML = '';
    const tileEls = TOOLKIT_ITEMS.map((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toolkit-tile';
      btn.setAttribute('aria-label', item.name);
      btn.innerHTML = `
        <span class="toolkit-tile-face" style="--tile-bg:${item.bg};">${item.svg}</span>
      `;
      grid.appendChild(btn);
      return btn;
    });

    // Group labels shown above each row in the sorted ("Tidy up") layout
    const groupLabelEls = TOOLKIT_GROUPS.map((g) => {
      const el = document.createElement('div');
      el.className = 'toolkit-group-label';
      el.textContent = g.title;
      board.appendChild(el);
      return el;
    });

    edgesSvg.innerHTML = TOOLKIT_EDGES.map((edge) => {
      const w = edge.label.length * 6.1 + 16;
      return `
        <g class="toolkit-edge">
          <path class="toolkit-line" pathLength="100"></path>
          <path class="toolkit-pulse" pathLength="100"></path>
          <path class="toolkit-arrow" d="M-7 -5L0 0L-7 5"></path>
          <g class="toolkit-chip">
            <rect x="${-w / 2}" y="-9" width="${w}" height="18" rx="9"></rect>
            <text y="3.5" text-anchor="middle">${edge.label}</text>
          </g>
        </g>
      `;
    }).join('');
    const edgeEls = Array.from(edgesSvg.querySelectorAll('.toolkit-edge'));

    const ctx2d = dotsCanvas.getContext('2d');
    const tiltCard = board.closest('.tilt-card');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const states = tileEls.map(() => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      r: 0,
      vr: 0,
      heading: Math.random() * Math.PI * 2,
      hx: 0,
      hy: 0
    }));

    let mode = 'free';
    let bw = 0;
    let bh = 0;
    let tileSize = 56;
    let scale = 1;
    let rafId = 0;
    let lastTime = 0;
    let zTop = 4;
    let drag = null;
    let storyIdx = 0;
    let storyTimer = 0;

    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, target: 0 };
    const tilt = { x: 0, y: 0, bx: 0, by: 0 };

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const rand = (lo, hi) => lo + Math.random() * (hi - lo);

    const measure = () => {
      bw = board.clientWidth;
      bh = board.clientHeight;
      tileSize = tileEls[0]?.offsetWidth || 56;
      scale = bw / 543;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dotsCanvas.width = Math.round(bw * dpr);
      dotsCanvas.height = Math.round(bh * dpr);
      ctx2d?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const bounds = () => ({
      l: 6,
      t: 44 * Math.max(scale, 0.8),
      r: Math.max(7, bw - tileSize - 6),
      b: Math.max(60, bh - tileSize - 62)
    });

    const drawDots = () => {
      if (!ctx2d) return;
      ctx2d.clearRect(0, 0, bw, bh);
      ctx2d.fillStyle = '#000';
      const radius = 95 * Math.max(scale, 0.75);
      const step = 20;
      for (let y = step / 2; y < bh; y += step) {
        for (let x = step / 2; x < bw; x += step) {
          const dx = x - ptr.x;
          const dy = y - ptr.y;
          const d = Math.hypot(dx, dy) || 1;
          const s = ptr.on * Math.max(0, 1 - d / radius);
          const c = s * s * (3 - 2 * s);
          ctx2d.globalAlpha = 0.14 + 0.2 * c;
          ctx2d.beginPath();
          ctx2d.arc(x + (dx / d) * 11 * c, y + (dy / d) * 11 * c, 1.1 * (1 + 0.2 * c), 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
      ctx2d.globalAlpha = 1;
    };

    const layoutTargets = () => {
      const b = bounds();
      if (mode === 'tidy') {
        // Three labeled rows: Languages & Frontend / Backend, Data & Databases / Tools & Workflow
        const availTop = b.t - 6;
        const block = (bh - 62 - availTop) / TOOLKIT_GROUPS.length;
        const colW = Math.min((bw - 16) / 9, tileSize * 1.4);
        TOOLKIT_GROUPS.forEach((g, gi) => {
          const top = availTop + block * gi;
          groupLabelEls[gi].style.top = `${top + 2}px`;
          g.tools.forEach((name, ti) => {
            const idx = TOOLKIT_ITEMS.findIndex((t) => t.name === name);
            if (idx < 0) return;
            states[idx].hx = bw / 2 + (ti - (g.tools.length - 1) / 2) * colW - tileSize / 2;
            states[idx].hy = top + block / 2 - tileSize / 2 + 10;
          });
        });
      } else {
        const topY = 48 * Math.max(scale, 0.62);
        const rowH = (bh - topY - 102 * Math.max(scale, 0.8)) / 5;
        const colW = Math.min((bw - 24) / 5, tileSize * 1.85);
        TOOLKIT_ITEMS.forEach((item, i) => {
          const [col, row] = item.pos;
          states[i].hx = bw / 2 + (col - 2) * colW - tileSize / 2;
          states[i].hy = topY + rowH * row;
        });
      }
      if (reduced) {
        states.forEach((s) => Object.assign(s, { x: s.hx, y: s.hy, r: 0, vx: 0, vy: 0, vr: 0 }));
      }
    };

    const updateFlowStory = () => {
      if (mode !== 'flow') {
        if (storyWrap) storyWrap.hidden = true;
        tileEls.forEach((el) => el.classList.remove('is-waiting', 'is-now'));
        edgeEls.forEach((el) => el.classList.remove('is-shown'));
        return;
      }
      if (storyWrap) storyWrap.hidden = false;
      const step = TOOLKIT_STORY[storyIdx] || TOOLKIT_STORY[0];
      if (storyText) storyText.textContent = step.text;
      if (stepsWrap) {
        stepsWrap.innerHTML = TOOLKIT_STORY.map(
          (st, i) =>
            `<button type="button" aria-label="Step ${i + 1}: ${st.text}" ${
              i === storyIdx ? 'aria-current="step"' : ''
            } class="${i <= storyIdx ? 'is-done' : ''}" data-step="${i}"></button>`
        ).join('');
        stepsWrap.querySelectorAll('button').forEach((b) => {
          b.addEventListener('click', () => {
            clearTimeout(storyTimer);
            storyIdx = Number(b.dataset.step);
            playSoftTapSound();
            updateFlowStory();
          });
        });
      }
      const stepIndexOf = (name) => TOOLKIT_STORY.findIndex((s) => s.tools.includes(name));
      TOOLKIT_ITEMS.forEach((item, i) => {
        const si = stepIndexOf(item.name);
        tileEls[i].classList.toggle('is-waiting', si > storyIdx);
        tileEls[i].classList.toggle('is-now', si === storyIdx);
      });
      TOOLKIT_EDGES.forEach((edge, i) => {
        const ready = storyIdx >= Math.max(stepIndexOf(edge.from), stepIndexOf(edge.to));
        edgeEls[i]?.classList.toggle('is-shown', ready);
      });

      clearTimeout(storyTimer);
      if (storyIdx < TOOLKIT_STORY.length - 1) {
        storyTimer = setTimeout(() => {
          storyIdx++;
          updateFlowStory();
        }, 2100);
      }
    };

    const renderTilesAndEdges = () => {
      states.forEach((s, i) => {
        tileEls[i].style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) rotate(${s.r.toFixed(1)}deg)`;
      });
      if (mode !== 'flow') return;
      const half = tileSize / 2;
      const padArrow = 9 * Math.max(scale, 0.7);
      TOOLKIT_EDGES.forEach((edge, i) => {
        const a = states[TOOLKIT_ITEMS.findIndex((t) => t.name === edge.from)];
        const b = states[TOOLKIT_ITEMS.findIndex((t) => t.name === edge.to)];
        if (!a || !b) return;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const horiz = Math.abs(dx) > Math.abs(dy) * 0.8;
        let x1 = a.x + half;
        let y1 = a.y + half;
        let x2 = b.x + half;
        let y2 = b.y + half;
        let d;
        if (horiz) {
          x1 += Math.sign(dx) * half;
          x2 -= Math.sign(dx) * (half + padArrow);
          const mx = (x1 + x2) / 2;
          d = `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
        } else {
          y1 += dy > 0 ? half : -half;
          y2 -= Math.sign(dy) * (half + padArrow * 0.6);
          const my = (y1 + y2) / 2;
          d = `M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
        }
        edgeEls[i].querySelectorAll('.toolkit-line, .toolkit-pulse').forEach((p) => p.setAttribute('d', d));
        const ang = horiz ? (dx > 0 ? 0 : 180) : dy > 0 ? 90 : -90;
        const chipOff = horiz ? 0 : (edge.label.length * 6.1 + 16) / 2 + 9;
        edgeEls[i].querySelector('.toolkit-arrow')?.setAttribute('transform', `translate(${x2} ${y2}) rotate(${ang}) scale(${Math.max(scale, 0.75)})`);
        edgeEls[i].querySelector('.toolkit-chip')?.setAttribute('transform', `translate(${(x1 + x2) / 2 + chipOff} ${(y1 + y2) / 2})`);
      });
    };

    const resolveCollisions = () => {
      const minD = tileSize * 1.07;
      for (let i = 0; i < states.length; i++) {
        for (let j = i + 1; j < states.length; j++) {
          const a = states[i];
          const b = states[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          if (dist >= minD) continue;
          const nx = dx / dist;
          const ny = dy / dist;
          const wa = drag?.i === i ? 0 : 1;
          const wb = drag?.i === j ? 0 : 1;
          const push = (minD - dist) / (wa + wb || 1);
          a.x -= nx * push * wa;
          a.y -= ny * push * wa;
          b.x += nx * push * wb;
          b.y += ny * push * wb;
          const relV = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
          if (relV <= 0) continue;
          const imp = (relV * 1.78) / (wa + wb || 1);
          a.vx -= imp * nx * wa;
          a.vy -= imp * ny * wa;
          b.vx += imp * nx * wb;
          b.vy += imp * ny * wb;
          const spin = clamp(relV * 0.14, 0, 150);
          a.vr -= spin * wa;
          b.vr += spin * wb;
        }
      }
    };

    const bounceWalls = (s) => {
      const b = bounds();
      if (s.x < b.l || s.x > b.r) {
        s.vx = (s.x < b.l ? 1 : -1) * Math.abs(s.vx) * 0.78;
        s.vr += s.vy * 0.05;
      }
      if (s.y < b.t || s.y > b.b) {
        s.vy = (s.y < b.t ? 1 : -1) * Math.abs(s.vy) * 0.78;
        s.vr += s.vx * 0.05;
      }
      s.x = clamp(s.x, b.l, b.r);
      s.y = clamp(s.y, b.t, b.b);
    };

    const setMode = (nextMode) => {
      mode = nextMode;
      board.classList.toggle('is-tidy', mode === 'tidy');
      board.classList.toggle('is-flow', mode === 'flow');
      tidyBtn?.setAttribute('aria-pressed', String(mode === 'tidy'));
      flowBtn?.setAttribute('aria-pressed', String(mode === 'flow'));
      if (hint) {
        hint.textContent = mode === 'flow' ? 'How I build & ship' : mode === 'tidy' ? 'Sorted by stack' : 'Grab one and throw it';
      }
      if (mode !== 'free') layoutTargets();
      if (mode === 'flow') storyIdx = reduced ? TOOLKIT_STORY.length - 1 : 0;
      updateFlowStory();
      renderTilesAndEdges();
      kick();
    };

    const scatterAll = () => {
      setMode('free');
      const b = bounds();
      if (reduced) {
        states.forEach((s) => Object.assign(s, { x: rand(b.l, b.r), y: rand(b.t, b.b), r: rand(-12, 12) }));
        for (let k = 0; k < 40; k++) {
          resolveCollisions();
          states.forEach(bounceWalls);
        }
        renderTilesAndEdges();
      } else {
        states.forEach((s) => {
          const ang = rand(0, Math.PI * 2);
          const spd = rand(0.9, 2) * 600 * scale;
          Object.assign(s, { vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, vr: rand(-160, 160) });
        });
        kick();
      }
    };

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;
      let keepGoing = drag !== null || (mode === 'free' && !reduced);

      if (tiltCard && !reduced) {
        tilt.x = parseFloat(tiltCard.style.getPropertyValue('--tilt-y')) || 0;
        tilt.y = -parseFloat(tiltCard.style.getPropertyValue('--tilt-x')) || 0;
        const k = 1 - Math.exp(-dt / 0.9);
        tilt.bx += (tilt.x - tilt.bx) * k;
        tilt.by += (tilt.y - tilt.by) * k;
        if (Math.abs(tilt.x - tilt.bx) + Math.abs(tilt.y - tilt.by) > 0.05) keepGoing = true;
      }

      const gx = (tilt.x - tilt.bx) * 95 * scale;
      const gy = (tilt.y - tilt.by) * 95 * scale;
      const cruise = 30 * scale;
      const dragK = Math.exp(-1.7 * dt);

      states.forEach((s, i) => {
        if (drag?.i === i) {
          if (now - drag.seen > 120) s.vx = s.vy = 0;
          return;
        }
        s.vx += gx * dt;
        s.vy += gy * dt;
        if (mode === 'free') {
          const spd = Math.hypot(s.vx, s.vy);
          if (spd > 2) s.heading = Math.atan2(s.vy, s.vx);
          s.heading += rand(-0.5, 0.5) * dt;
          const nextSpd = spd > cruise ? cruise + (spd - cruise) * dragK : spd + (cruise - spd) * (1 - Math.exp(-1.4 * dt));
          s.vx = Math.cos(s.heading) * Math.min(nextSpd, 2200);
          s.vy = Math.sin(s.heading) * Math.min(nextSpd, 2200);
          s.vr *= Math.exp(-1.3 * dt);
          s.vr -= ((((s.r + 180) % 360) + 360) % 360 - 180) * 0.5 * dt;
        } else {
          s.vx += ((s.hx - s.x) * 95 - s.vx * 13) * dt;
          s.vy += ((s.hy - s.y) * 95 - s.vy * 13) * dt;
          s.vr += (((((-s.r % 360) + 540) % 360) - 180) * 95 - s.vr * 13) * dt;
          if (Math.hypot(s.vx, s.vy) + Math.hypot(s.hx - s.x, s.hy - s.y) + Math.abs(s.vr) > 0.6) {
            keepGoing = true;
          } else {
            Object.assign(s, { x: s.hx, y: s.hy, r: 0, vx: 0, vy: 0, vr: 0 });
          }
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.r += s.vr * dt;
      });

      if (mode === 'free') {
        resolveCollisions();
        states.forEach((s, i) => {
          if (drag?.i !== i) bounceWalls(s);
        });
        resolveCollisions();
        const b = bounds();
        states.forEach((s) => {
          s.x = clamp(s.x, b.l, b.r);
          s.y = clamp(s.y, b.t, b.b);
        });
      }

      renderTilesAndEdges();

      if (ptr.on > 0.005 || ptr.target > 0) {
        const k = 1 - Math.exp(-11 * dt);
        ptr.x += (ptr.tx - ptr.x) * k;
        ptr.y += (ptr.ty - ptr.y) * k;
        ptr.on += (ptr.target - ptr.on) * k;
        if (ptr.target === 0 && ptr.on < 0.01) ptr.on = 0;
        drawDots();
        if (Math.abs(ptr.tx - ptr.x) + Math.abs(ptr.ty - ptr.y) + Math.abs(ptr.target - ptr.on) > 0.1) {
          keepGoing = true;
        }
      }

      rafId = keepGoing ? requestAnimationFrame(step) : 0;
    };

    const kick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const toBoard = (e) => {
      const r = board.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * bw, y: ((e.clientY - r.top) / r.height) * bh };
    };

    const ac = new AbortController();
    const sig = { signal: ac.signal };

    board.addEventListener('pointerdown', (e) => {
      const tile = e.target.closest('.toolkit-tile');
      if (!tile || drag || e.button !== 0) return;
      e.stopPropagation();
      const idx = tileEls.indexOf(tile);
      const p = toBoard(e);
      Object.assign(states[idx], { vx: 0, vy: 0, vr: 0 });
      drag = { i: idx, id: e.pointerId, sx: p.x, sy: p.y, bx: states[idx].x, by: states[idx].y, trail: [{ ...p, t: e.timeStamp }], seen: performance.now() };
      tile.setPointerCapture(e.pointerId);
      tile.classList.add('is-held');
      tile.style.zIndex = String(++zTop);
      playSoftTapSound();
      kick();
    }, sig);

    board.addEventListener('pointermove', (e) => {
      const p = toBoard(e);
      if (!reduced) {
        if (ptr.target === 0 && ptr.on < 0.05) Object.assign(ptr, { x: p.x, y: p.y });
        Object.assign(ptr, { tx: p.x, ty: p.y, target: 1 });
        kick();
      }
      if (!drag || e.pointerId !== drag.id) return;
      const s = states[drag.i];
      const b = bounds();
      if (mode === 'tidy' && Math.hypot(p.x - drag.sx, p.y - drag.sy) > 3) setMode('free');
      drag.trail.push({ ...p, t: e.timeStamp });
      while (drag.trail.length > 2 && e.timeStamp - drag.trail[0].t > 100) drag.trail.shift();
      const head = drag.trail[0];
      const dt = Math.max((e.timeStamp - head.t) / 1000, 0.008);
      s.vx = clamp((p.x - head.x) / dt, -2200, 2200);
      s.vy = clamp((p.y - head.y) / dt, -2200, 2200);
      s.x = clamp(drag.bx + p.x - drag.sx, b.l, b.r);
      s.y = clamp(drag.by + p.y - drag.sy, b.t, b.b);
      drag.seen = performance.now();
      kick();
    }, sig);

    const endDrag = (e) => {
      if (e.pointerType !== 'mouse') ptr.target = 0;
      if (!drag || e.pointerId !== drag.id) return;
      const s = states[drag.i];
      tileEls[drag.i].classList.remove('is-held');
      if (!reduced && e.timeStamp - drag.trail[drag.trail.length - 1].t > 120) {
        s.vx = s.vy = 0;
      } else {
        s.vr = clamp(s.vx * 0.08, -220, 220);
      }
      drag = null;
      playPaperSlideSound();
      kick();
    };
    board.addEventListener('pointerup', endDrag, sig);
    board.addEventListener('pointercancel', endDrag, sig);
    board.addEventListener('pointerleave', () => {
      ptr.target = 0;
      kick();
    }, sig);

    board.addEventListener('keydown', (e) => {
      const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      const idx = tileEls.indexOf(e.target);
      if (!arrows || idx < 0) return;
      e.preventDefault();
      if (mode === 'tidy') setMode('free');
      states[idx].vx += arrows[0] * 420 * scale;
      states[idx].vy += arrows[1] * 420 * scale;
      kick();
    }, sig);

    tidyBtn?.addEventListener('click', () => {
      playSoftTapSound();
      setMode('tidy');
    }, sig);
    scatterBtn?.addEventListener('click', () => {
      playPaperSlideSound();
      scatterAll();
    }, sig);
    flowBtn?.addEventListener('click', () => {
      playSoftTapSound();
      setMode('flow');
    }, sig);

    measure();
    states.forEach((s, i) => {
      s.x = bw / 2 - tileSize / 2 + ((i % 4) - 1.5) * tileSize * 0.6;
      s.y = bh / 2 - tileSize / 2 + (Math.floor(i / 4) - 1) * tileSize * 0.6;
    });
    drawDots();
    // Open already sorted into the three labeled rows (use the Scatter button to throw them around)
    setMode('tidy');

    toolkitCleanup = () => {
      cancelAnimationFrame(rafId);
      clearTimeout(storyTimer);
      ac.abort();
    };
  };

  const openModal = (key) => {
    const item = ABOUT_TABS[key];
    if (!item || !modal || !modalPaper || openId || liftingId) return;
    openId = key;
    renderDeck();
    playPaperPopSound();
    modal.classList.remove('is-closing');
    modalWrap?.classList.remove('is-falling');
    modalWrap?.getAnimations().forEach((a) => a.cancel());
    modalPaper.innerHTML = item.html;
    modal.hidden = false;
    if (item.isToolkit) bindToolkitTiles();
  };

  const closeModal = () => {
    if (!openId || closingModal || !modal || !modalWrap) return;
    closingModal = true;
    const closingKey = openId;
    modal.classList.add('is-closing');
    modalWrap.classList.add('is-falling');
    modalTilt?.style.setProperty('--tilt-x', '0deg');
    modalTilt?.style.setProperty('--tilt-y', '0deg');
    playPaperSlideSound();

    const finishClose = () => {
      toolkitCleanup?.();
      toolkitCleanup = null;
      openId = null;
      closingModal = false;
      modal.hidden = true;
      modal.classList.remove('is-closing');
      modalWrap.classList.remove('is-falling');
      modalWrap.getAnimations().forEach((a) => a.cancel());
      renderDeck();
      playPaperPopSound();
      shakeAboutStage(closingKey);
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      finishClose();
      return;
    }

    const sRect = stage.getBoundingClientRect();
    const mRect = modalWrap.getBoundingClientRect();
    const dx = sRect.left + sRect.width / 2 - (mRect.left + mRect.width / 2);
    const dy = sRect.top + 220 - (mRect.top + mRect.height / 2);
    const sc = Math.min(0.65, 290 / Math.max(mRect.width, 1));
    const anim = modalWrap.animate(
      [
        { transform: 'none', offset: 0, easing: 'cubic-bezier(0.3, 0, 0.3, 1)' },
        { transform: 'translateY(-14px) scale(0.97) rotate(1deg)', offset: 0.2, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' },
        { transform: `translate(${dx}px, ${dy - 140}px) scale(${sc * 1.12}) rotate(5deg)`, offset: 0.66, easing: 'cubic-bezier(0.6, 0, 0.9, 0.35)' },
        { transform: `translate(${dx}px, ${dy}px) scale(${sc}) rotate(-2deg)`, offset: 1 }
      ],
      { duration: 750, fill: 'forwards' }
    );
    anim.onfinish = finishClose;
  };

  modalClose?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeModal();
  });
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openId) closeModal();
  });

  const bringToTopOrOpen = (key) => {
    if (openId || liftingId) return;
    if (order[0] === key) {
      openModal(key);
      return;
    }
    liftingId = key;
    renderDeck();
    setTimeout(() => {
      order = [key, ...order.filter((k) => k !== key)];
      jitterMap[key] = { x: (Math.random() - 0.5) * 24, y: (Math.random() - 0.5) * 14, rot: (Math.random() - 0.5) * 7 };
      liftingId = null;
      playPaperSlideSound();
      syncTabs();
      renderDeck();
    }, 240);
  };

  const renderDeck = () => {
    deck.innerHTML = '';
    ABOUT_ORDER.forEach((key) => {
      const item = ABOUT_TABS[key];
      const idx = order.indexOf(key);
      const pos = stackOffsets[idx] || stackOffsets[0];
      const jit = jitterMap[key] || { x: 0, y: 0, rot: 0 };
      const isLanded = landed.has(key);
      const isLifting = liftingId === key;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.paper = key;
      btn.className = 'about-paper';
      btn.style.zIndex = String(isLifting ? 40 : 15 - idx);
      btn.style.visibility = openId === key ? 'hidden' : 'visible';
      btn.style.transform = isLanded
        ? isLifting
          ? `translate(${pos.x + jit.x}px, ${pos.y + jit.y - 90}px) rotate(${(pos.rot + jit.rot) * 0.4}deg) scale(1.05)`
          : `translate(${pos.x + jit.x}px, ${pos.y + jit.y}px) rotate(${pos.rot + jit.rot}deg)`
        : `translate(${pos.x}px, -560px) rotate(${pos.rot * 2.5}deg)`;
      btn.setAttribute('aria-label', idx === 0 ? `Open ${key}` : `Bring ${key} to the top`);
      btn.innerHTML = `
        <div class="about-paper-inner">
          <div class="about-paper-kicker">${item.kicker}</div>
          <div class="about-paper-title">${item.title}</div>
          <div class="about-paper-preview">${item.preview}</div>
          ${idx === 0 ? '<span class="about-paper-open-hint">Click to read full card ↗</span>' : ''}
        </div>
      `;
      btn.addEventListener('click', () => bringToTopOrOpen(key));
      deck.appendChild(btn);
    });
  };

  const syncTabs = () => {
    tabs.forEach((b) => {
      const active = b.dataset.aboutTab === order[0];
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
  };

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.aboutTab;
      if (order[0] !== key) bringToTopOrOpen(key);
    });
  });

  triggerAboutEnter = () => {
    dropTimers.forEach(clearTimeout);
    dropTimers = [];
    landed = new Set();
    renderDeck();
    [...ABOUT_ORDER].reverse().forEach((key, i) => {
      dropTimers.push(
        setTimeout(() => {
          landed.add(key);
          playPaperSlideSound();
          renderDeck();
        }, 320 + i * 240)
      );
    });
  };

  renderDeck();
  syncTabs();
}

/* ==========================================================================
   6. DOCK NAVIGATION & SCROLL-SPY (Exact ref behavior)
   ========================================================================== */
function initDockNavigation() {
  const dock = document.querySelector('.dock-nav');
  const group = document.getElementById('dockNavGroup');
  const pill = document.getElementById('dockNavPill');
  const homeView = document.getElementById('homeView');
  const snapsView = document.getElementById('snapsView');
  const aboutView = document.getElementById('aboutView');

  const sectionKeys = ['mobile', 'web', 'components', 'store'];
  let currentRoute = 'mobile';

  const updatePill = () => {
    if (!group || !pill) return;
    const isSection = sectionKeys.includes(currentRoute);
    const activeBtn = isSection ? group.querySelector(`.dock-nav-tab[data-nav="${currentRoute}"]`) : null;
    if (activeBtn) {
      pill.style.opacity = '1';
      pill.style.width = `${activeBtn.offsetWidth}px`;
      pill.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    } else {
      pill.style.opacity = '0';
    }
  };

  const setActiveNav = (key) => {
    currentRoute = key;
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      if (btn.classList.contains('inline-link-btn')) return;
      const isCurrent = btn.dataset.nav === key;
      btn.classList.toggle('is-active', isCurrent);
      if (isCurrent) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    updatePill();
  };

  const navigate = (key) => {
    if (sectionKeys.includes(key)) {
      const wasSubpage = homeView.hidden;
      homeView.hidden = false;
      snapsView.hidden = true;
      aboutView.hidden = true;
      dock?.classList.remove('dock-nav--centered');
      setActiveNav(key);

      requestAnimationFrame(() => {
        const target = document.getElementById(`work-${key}`);
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 32;
          window.scrollTo({ top: Math.max(0, top), behavior: wasSubpage ? 'instant' : 'smooth' });
        }
      });
    } else {
      homeView.hidden = true;
      snapsView.hidden = key !== 'snaps';
      aboutView.hidden = key !== 'about';
      dock?.classList.add('dock-nav--centered');
      setActiveNav(key);
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (key === 'about') triggerAboutEnter();
    }
  };

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      playSoftTapSound();
      navigate(el.dataset.nav);
    });
  });

  // Scroll-spy for Home sections
  let rafId = 0;
  const onScroll = () => {
    rafId = 0;
    if (homeView.hidden) return;
    const threshold = window.innerHeight * 0.4;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let activeKey = sectionKeys[0];
    for (const key of sectionKeys) {
      const el = document.getElementById(`work-${key}`);
      if (el && el.getBoundingClientRect().top <= threshold) {
        activeKey = key;
      }
    }
    if (atBottom) activeKey = sectionKeys[sectionKeys.length - 1];
    if (activeKey !== currentRoute) setActiveNav(activeKey);
  };

  window.addEventListener('scroll', () => {
    if (!rafId) rafId = requestAnimationFrame(onScroll);
  }, { passive: true });

  if (window.ResizeObserver && group) {
    new ResizeObserver(updatePill).observe(group);
  }
  window.addEventListener('load', updatePill);
  requestAnimationFrame(updatePill);
}

/* ==========================================================================
   7. FULLSCREEN CASE STUDY LIGHTBOX OVERLAY
   ========================================================================== */
let activeOverlayProject = null;
let overlaySlideIdx = 0;

function initProjectOverlay() {
  const overlay = document.getElementById('projectOverlay');
  const dotsBg = document.getElementById('overlayDots');
  const panel = document.getElementById('overlayPanel');
  const panelToggle = document.getElementById('overlayPanelToggle');
  const closeBtn = document.getElementById('overlayCloseBtn');
  const prevBtn = document.getElementById('overlayPrevBtn');
  const nextBtn = document.getElementById('overlayNextBtn');
  if (!overlay) return;

  overlay.addEventListener('pointermove', (e) => {
    dotsBg?.style.setProperty('--spot-x', `${e.clientX}px`);
    dotsBg?.style.setProperty('--spot-y', `${e.clientY}px`);
  });

  panelToggle?.addEventListener('click', () => panel?.classList.toggle('is-open'));

  const close = () => {
    if (!overlay.hidden) playPaperPopSound();
    overlay.hidden = true;
    document.body.classList.remove('glass-active');
    activeOverlayProject = null;
  };

  closeBtn?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target === dotsBg) close();
  });

  prevBtn?.addEventListener('click', () => {
    playSoftTapSound();
    stepOverlaySlide(-1);
  });
  nextBtn?.addEventListener('click', () => {
    playSoftTapSound();
    stepOverlaySlide(1);
  });

  // Mouse-wheel slide switching (700ms debounce, min deltaY 12)
  let wheelLock = false;
  overlay.addEventListener('wheel', (e) => {
    if (overlay.hidden) return;
    e.preventDefault();
    if (wheelLock || Math.abs(e.deltaY) < 12) return;
    wheelLock = true;
    playSoftTapSound();
    stepOverlaySlide(e.deltaY > 0 ? 1 : -1);
    setTimeout(() => {
      wheelLock = false;
    }, 700);
  }, { passive: false });

  document.addEventListener('keydown', (e) => {
    if (overlay.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') stepOverlaySlide(-1);
    if (e.key === 'ArrowRight') stepOverlaySlide(1);
  });
}

function openProjectOverlay(proj, initialSlide = 0) {
  const overlay = document.getElementById('projectOverlay');
  if (!overlay) return;
  playPaperPopSound();

  activeOverlayProject = proj;
  overlaySlideIdx = initialSlide;

  const logo = document.getElementById('overlayLogo');
  if (logo) {
    logo.style.background = proj.accent;
    logo.textContent = proj.badge;
  }
  document.getElementById('overlayName').textContent = proj.name;
  document.getElementById('overlayTag').textContent = proj.tag;
  document.getElementById('overlayDesc').textContent = proj.description;

  const hl = document.getElementById('overlayHighlights');
  if (hl) hl.innerHTML = proj.highlights.map((h) => `<li>${h}</li>`).join('');

  const tech = document.getElementById('overlayTech');
  if (tech) tech.innerHTML = proj.tech.map((t) => `<span>${t}</span>`).join('');

  const links = document.getElementById('overlayLinks');
  if (links) {
    links.innerHTML = [
      proj.liveUrl
        ? `<a class="overlay-cta-btn" href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer">Website ↗</a>`
        : '',
      `<a class="overlay-cta-btn overlay-cta-btn--ghost" href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
    ].join('');
  }

  renderOverlaySlide();
  overlay.hidden = false;
  document.body.classList.add('glass-active');
}

function stepOverlaySlide(delta) {
  if (!activeOverlayProject) return;
  overlaySlideIdx = (overlaySlideIdx + delta + 2) % 2;
  renderOverlaySlide();
}

function renderOverlaySlide() {
  const wrap = document.getElementById('overlayMediaWrap');
  const inds = document.getElementById('overlayIndicators');
  if (!wrap || !activeOverlayProject) return;

  if (overlaySlideIdx === 0) {
    wrap.innerHTML = `<img src="${activeOverlayProject.image}" alt="${activeOverlayProject.name}" />`;
  } else {
    wrap.innerHTML = `
      <div class="arch-slide" style="min-width:min(680px,80vw); min-height:360px;">
        <span class="arch-slide-kicker">${activeOverlayProject.tag}</span>
        <h3 class="arch-slide-title">${activeOverlayProject.name} — Architecture</h3>
        <ul class="arch-slide-list">
          ${activeOverlayProject.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  if (inds) {
    inds.innerHTML = '';
    [0, 1].forEach((i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `project-overlay-dot${i === overlaySlideIdx ? ' is-active' : ''}`;
      dot.setAttribute('aria-label', `View ${i + 1}`);
      dot.addEventListener('click', () => {
        overlaySlideIdx = i;
        renderOverlaySlide();
      });
      inds.appendChild(dot);
    });
  }
}

/* ==========================================================================
   8. TILT CARDS & INTERACTIVE COMPONENTS
   ========================================================================== */
function initTiltCards() {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 9;
      const ry = (px - 0.5) * 9;
      const angle = (Math.atan2(py - 0.5, px - 0.5) * 180) / Math.PI + 90;
      card.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`);
      card.style.setProperty('--glow-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--glow-y', `${(py * 100).toFixed(1)}%`);
      card.style.setProperty('--glow-angle', `${angle.toFixed(1)}deg`);
      card.style.setProperty('--glow-opacity', '1');
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      card.style.setProperty('--glow-opacity', '0');
    });
  });
}

function initComponents() {
  const ragOutput = document.getElementById('ragSimOutput');
  const ragBtns = document.querySelectorAll('[data-rag-mode]');
  const ragSamples = {
    hybrid: `MATCH (d:Policy)-[:GOVERNED_BY]->(r:Rule)<br/>WHERE r.domain = 'Credit Risk'<br/>+ SQL JOIN accounts WHERE status = 'ACTIVE'<br/>→ 4 verified citations · 118ms`,
    graph: `MATCH path = (d:Document)-[:REFERENCES*1..2]->(e:Entity)<br/>RETURN path LIMIT 6<br/>→ 14 connected Neo4j nodes · 42ms`,
    sql: `SELECT doc_id, title, updated_at<br/>FROM adb_policies WHERE dept = 'Retail'<br/>ORDER BY updated_at DESC;<br/>→ 12 structured rows · 19ms`
  };
  if (ragOutput) ragOutput.innerHTML = ragSamples.hybrid;
  ragBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      ragBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (ragOutput) ragOutput.innerHTML = ragSamples[btn.dataset.ragMode] || ragSamples.hybrid;
    });
  });

  const clockEl = document.getElementById('liveClockDisplay');
  const updateClock = () => {
    if (!clockEl) return;
    const str = new Intl.DateTimeFormat('en-US', {
      timeZone: 'UTC',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(new Date());
    clockEl.textContent = `${str} GMT`;
  };
  updateClock();
  setInterval(updateClock, 1000);

  const biData = {
    all: { kpis: [['84.7%', 'Pass Rate'], ['312', 'Students'], ['+9.2%', 'YoY Gain']], points: [54, 62, 60, 71, 75, 81, 85] },
    stem: { kpis: [['88.1%', 'Pass Rate'], ['164', 'Students'], ['+11.4%', 'YoY Gain']], points: [58, 66, 69, 74, 80, 84, 88] },
    ict: { kpis: [['92.4%', 'Pass Rate'], ['148', 'Students'], ['+13.0%', 'YoY Gain']], points: [65, 70, 74, 79, 85, 90, 92] }
  };

  const renderBi = (key) => {
    const item = biData[key] || biData.all;
    const grid = document.getElementById('biMetricsGrid');
    const chart = document.getElementById('biSparkChart');
    if (grid) {
      grid.innerHTML = item.kpis.map(([val, lbl]) => `<div class="bi-kpi"><strong>${val}</strong><span>${lbl}</span></div>`).join('');
    }
    if (chart) {
      const w = 320;
      const h = 110;
      const pad = 16;
      const coords = item.points.map((v, i) => [
        pad + (i * (w - pad * 2)) / (item.points.length - 1),
        h - pad - ((v - 45) / 55) * (h - pad * 2)
      ]);
      const d = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
      chart.innerHTML = `
        <path d="${d}" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        ${coords.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#2563eb" stroke="#fff" stroke-width="1.5"/>`).join('')}
      `;
    }
  };
  renderBi('all');
  document.querySelectorAll('.bi-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.bi-filter-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderBi(btn.dataset.bi);
    });
  });

  const simBtn = document.getElementById('simulateDeeplinkBtn');
  const statusCard = document.getElementById('deeplinkStatusCard');
  const stateText = document.getElementById('deeplinkStateText');
  simBtn?.addEventListener('click', () => {
    if (!statusCard || !stateText) return;
    statusCard.classList.remove('is-launched');
    stateText.textContent = 'Resolving deep-link intent...';
    setTimeout(() => {
      statusCard.classList.add('is-launched');
      stateText.textContent = 'Opened Ikolilu Parent Portal on Play Store ✓';
    }, 350);
  });
}