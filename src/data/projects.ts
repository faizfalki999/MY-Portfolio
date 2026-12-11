import type { Project } from "./types";

/**
 * Cards on the Projects tab, in display order.
 * The first card also appears in the "Featured Projects" box on the Home tab.
 */
export const PROJECTS: Project[] = [
  {
    "id": "nuvera-skincare",
    "title": "Nuvera Skincare: Shopify E-commerce Store",
    "description": "A custom-designed Shopify store for a Pakistani skincare brand, replacing its old AI-built website. It includes a full product catalogue, cash-on-delivery checkout, courier integration, and launch-ready SEO.",
    "tags": [
      "Shopify",
      "E-commerce",
      "Liquid",
      "Web Design",
      "Pakistan"
    ],
    "badgeText": "Live",
    "image": "/assets/images/nuvera/cover.png",
    "hoverImage": "/assets/images/nuvera/gallery-1.png",
    "link": "/projects/nuvera",
    "liveSite": "https://nuveraskincare.com"
  },
  {
    "id": "vayaosa-coming-soon",
    "title": "Vayaosa: Coming Soon Page",
    "description": "A luxury pre-launch page for the Vayaosa brand with an interactive 3D monogram. Waitlist signups are saved to a Postgres database and get an automatic welcome email.",
    "tags": [
      "JAVASCRIPT",
      "THREE.JS",
      "SERVERLESS",
      "POSTGRES",
      "UI/UX"
    ],
    "badgeText": "Live",
    "image": "/assets/images/vayaosa-hero.png",
    "hoverImage": "/assets/images/vayaosa-preview.png",
    "link": "/projects/vayaosa",
    "liveSite": "https://vayaosa.com"
  },
  {
    "id": "conceptlab-solutions",
    "title": "ConceptLab Solutions",
    "description": "A Next.js website for a software company offering legacy modernization, custom .NET development, system integration, and AI automation, with an animated services hero and project enquiry form.",
    "tags": [
      "NEXT.JS",
      "REACT",
      "TYPESCRIPT",
      "TAILWIND",
      "FRAMER MOTION"
    ],
    "badgeText": "Live",
    "image": "/assets/images/conceptlab/cover.png",
    "hoverImage": "/assets/images/conceptlab/preview.png",
    "link": "/projects/conceptlab",
    "liveSite": "https://conceptlab-gold.vercel.app"
  },
  {
    "id": "repairpos",
    "title": "RepairPOS: Mobile Repair Shop App",
    "description": "An offline Android point-of-sale app for phone repair shops. Staff log jobs in a few taps, print thermal slips with QR codes, send WhatsApp updates, and track bills, parts, dealer credit and daily reports, in English or Roman Urdu.",
    "tags": [
      "FLUTTER",
      "DART",
      "ANDROID",
      "SQLITE",
      "OFFLINE-FIRST"
    ],
    "badgeText": "Android App",
    "image": "/assets/images/repairpos-hero.png",
    "hoverImage": "/assets/images/repairpos-preview.png",
    "link": "/projects/repairpos"
  },
  {
    "id": "airways-travel-tours",
    "title": "Airways Travel & Tours",
    "description": "A comprehensive commercial travel & tourism platform featuring international flight bookings, curated holiday packages, luxury Umrah & Hajj itineraries, fast-track visa assistance, and corporate partner integrations.",
    "tags": [
      "HTML5",
      "CSS3",
      "JAVASCRIPT",
      "PRODUCTION",
      "UI/UX"
    ],
    "badgeText": "Live",
    "image": "/assets/images/airways-hero.png",
    "hoverImage": "/assets/images/airways-preview.png",
    "link": "/projects/airways",
    "liveSite": "https://airwaystravelandtours.com"
  },
  {
    "id": "valorant-poster-generator",
    "title": "Valorant Poster Generator",
    "description": "A local poster studio & layout editor for building high-res Night Market banners with batch image processing, custom skin positioning, and price/discount customization.",
    "tags": [
      "PYTHON",
      "FLASK",
      "PILLOW",
      "GOOGLE SHEETS",
      "AUTOMATION"
    ],
    "badgeText": "Live",
    "image": "/assets/images/valorant-poster-cover.jpg",
    "hoverImage": "/assets/images/valorant-poster-preview.png",
    "link": "/projects/valorant-poster-generator",
    "liveSite": "https://github.com/faizfalki999/Valorant_poster_maker",
    "liveLabel": "GitHub"
  },
  {
    "id": "printprox-kiosk",
    "title": "PrintProx Kiosk",
    "description": "A self-service QR code cloud printing kiosk featuring real-time WebSocket telemetry, mobile file uploads, automatic page counting, and mobile payment gateway integration.",
    "tags": [
      "NODE.JS",
      "EXPRESS",
      "WEBSOCKETS",
      "SQLITE"
    ],
    "badgeText": "Live",
    "image": "/assets/images/printprox-kiosk.png",
    "hoverImage": "/assets/images/printprox-upload.png",
    "link": "/projects/printprox"
  },
  {
    "id": "creative-web-studio",
    "title": "Betryd Studio",
    "description": "A streetwear creative studio site with a signup modal for early access, built and deployed live.",
    "tags": [
      "REACT",
      "VERCEL",
      "POSTGRES"
    ],
    "badgeText": "Live",
    "image": "/assets/images/betryd-preview.png",
    "hoverImage": "/assets/images/betryd-signup-modal.png",
    "link": "/projects/betryd",
    "liveSite": "https://www.betryd.com"
  },
  {
    "id": "haseeb-creative-portfolio",
    "title": "Haseeb Ali Portfolio",
    "description": "A dark-themed creative portfolio website engineered for a visual designer & video editor, featuring bold editorial typography, crimson accent styling, glassmorphism, and an interactive lightbox showcase.",
    "tags": [
      "HTML5",
      "CSS3",
      "JAVASCRIPT",
      "UI/UX"
    ],
    "badgeText": "Live",
    "image": "/assets/images/haseeb-portfolio-hero.png",
    "hoverImage": "/assets/images/haseeb-portfolio-preview.png",
    "link": "/projects/haseeb-portfolio",
    "liveSite": "https://haseeb-creative.vercel.app"
  },
  {
    "id": "taqi-multimedia-portfolio",
    "title": "Taqi Haider Portfolio",
    "description": "A grid-editorial multimedia design portfolio featuring bold streetwear typography, dynamic 2D vector animation, branding identity systems, and motion showcases.",
    "tags": [
      "HTML5",
      "JAVASCRIPT",
      "FIREBASE",
      "CLOUDINARY",
      "CMS"
    ],
    "badgeText": "Live",
    "image": "/assets/images/taqi-portfolio-hero.png",
    "hoverImage": "/assets/images/taqi-portfolio-preview.png",
    "link": "/projects/taqi-portfolio",
    "liveSite": "https://taqis-protfolio.vercel.app"
  }
];
