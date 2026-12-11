import type { CaseStudy } from "./types";

/**
 * Case study pages, one per project. Each entry becomes /projects/<slug>.
 * Image paths are relative to the public/ folder.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "nuvera",
    title: "Nuvera Skincare: Shopify E-commerce Store",
    metaDescription: "A custom-designed Shopify store for Pakistani skincare brand Nuvera Skincare, replacing an old AI-built website. Features Dawn-based theme, COD checkout, PostEx courier tracking, and SEO.",
    category: "E-Commerce Case Study • Shopify",
    badge: "Live",
    headline: "A custom-designed Shopify store for a Pakistani skincare brand, replacing its old AI-built website. It includes a full product catalogue, cash-on-delivery checkout, courier integration, and launch-ready SEO.",
    client: { name: "Nuvera Skincare", line: "Lahore, Pakistan", note: "Skincare, body care, hair removal, fragrances" },
    role: { title: "Web Designer & Developer", line: "Store design, setup, and launch" },
    status: { title: "Completed & Deployed", line: "Production Storefront" },
    live: { url: "https://nuveraskincare.com", label: "nuveraskincare.com", note: "Active customer storefront", button: "Live Store" },
    cover: { src: "/assets/images/nuvera/cover.png", alt: "Nuvera Skincare Shopify Store Hero and Featured Products", label: "Storefront Homepage" },
    backgroundTitle: "Redesigning Nuvera Skincare for Growth",
    background: [
      "Nuvera Skincare is an emerging personal care and fragrance brand based in Lahore, Pakistan. The brand needed to replace its legacy AI-generated site with a robust, branded e-commerce infrastructure tailored specifically to the nuances of Pakistan's retail market.",
      "The project entailed architecting a tailored Shopify experience using the Dawn theme framework, restructuring their 15-product catalogue into intuitive collections, integrating local cash-on-delivery logistics via PostEx, setting up tier-based delivery rates, and hardening store policies and metadata for organic search discovery.",
    ],
    highlights: [
      { tag: "Theme Architecture", title: "Custom Dawn Shopify Theme", text: "Custom Shopify theme built on Dawn, with polished homepage, FAQ, About, and Contact pages designed for intuitive customer navigation and brand elegance." },
      { tag: "Product Catalogue", title: "15 Products & Bundle Builder", text: "15 products across Skincare, Bodycare, Fragrances, Deals, and a \"Build Your Bundle\" collection designed to boost average order value." },
      { tag: "Payment & Rates", title: "Cash on Delivery (COD) Checkout", text: "Cash on Delivery checkout with local delivery rates: Rs 250 standard, free over Rs 5,000 for seamless conversion without card friction." },
      { tag: "Courier Integration", title: "PostEx Courier Fulfilment", text: "PostEx courier app for order fulfilment and tracking, automating booking slips, order dispatch, and customer shipment tracking." },
      { tag: "Operations & Compliance", title: "Inventory Tracking & Policies", text: "Inventory tracking, discount codes, and refund, shipping, and contact policies ensuring transparent customer expectations and smooth operations." },
      { tag: "Infrastructure & SEO", title: "Custom Domain, SSL & Launch SEO", text: "Custom domain with DNS and SSL, plus SEO titles, meta descriptions, and image alt text configured across products and pages." },
    ],
    techStack: ["Shopify", "Liquid", "JSON Templates", "Shopify Admin GraphQL API", "Shopify CLI"],
    galleryIntro: "Screenshots of the live store: product collections, delivery and COD policy, and a product page.",
    gallery: [
      { src: "/assets/images/nuvera/gallery-1.png", alt: "Nuvera Skincare Collections and Product Catalogue", tag: "Catalogue & Bundles", title: "Product Collections", text: "15 products across Skincare, Bodycare, Fragrances, and Deals." },
      { src: "/assets/images/nuvera/gallery-2.png", alt: "Shipping policy with Cash on Delivery, PostEx delivery, and delivery rates", tag: "Delivery & Payment", title: "COD & Delivery Rates", text: "Rs 250 delivery, free over Rs 5,000, Cash on Delivery, and PostEx courier delivery in 3–5 working days." },
      { src: "/assets/images/nuvera/gallery-3.png", alt: "Glass Skin Rice Serum product page with delivery and COD details", tag: "Product Pages", title: "Product Detail Page", text: "Key benefits, skin-type tag, and delivery and Cash on Delivery details beside Add to Cart." },
    ],
    cta: { kicker: "Ready to explore?", title: "Experience the Live Storefront", text: "Explore the responsive Dawn layout, product pages, and checkout on the live domain.", label: "Visit nuveraskincare.com ↗" },
  },
  {
    "slug": "vayaosa",
    "title": "Vayaosa: Coming Soon Page",
    "metaDescription": "A luxury pre-launch page for the Vayaosa brand with an interactive 3D monogram, a waitlist backed by Postgres, and automatic welcome emails.",
    "category": "Brand Launch Page • Web",
    "badge": "Live",
    "headline": "A luxury pre-launch page for the Vayaosa brand, built around an interactive 3D monogram. Visitors join the waitlist, signups are saved to a Postgres database, and a welcome email goes out automatically.",
    "client": {
      "name": "Vayaosa",
      "line": "New brand, launching 2026",
      "note": "Pre-launch waitlist"
    },
    "role": {
      "title": "Web Designer & Developer",
      "line": "Design, 3D, backend, and launch"
    },
    "status": {
      "title": "Completed & Deployed",
      "line": "Collecting waitlist signups"
    },
    "live": {
      "url": "https://vayaosa.com",
      "label": "vayaosa.com",
      "note": "Live pre-launch page"
    },
    "cover": {
      "src": "/assets/images/vayaosa-hero.png",
      "alt": "Vayaosa coming soon page with the 3D V monogram",
      "label": "Landing Page"
    },
    "backgroundTitle": "Building Anticipation Before Launch",
    "background": [
      "Vayaosa is a new brand preparing for its 2026 launch. Before any products go live, it needed a page that sets a premium tone and turns early visitors into a list of people to contact on launch day.",
      "I designed and built a single-screen coming-soon page around the brand's V monogram, rendered as a metallic 3D object that visitors can drag to rotate. Behind it, a small serverless backend saves each signup to a Postgres database and sends a confirmation email, with an unsubscribe link in every message."
    ],
    "highlights": [
      {
        "tag": "3D Branding",
        "title": "Interactive 3D Monogram",
        "text": "The V mark is rendered in Three.js with studio lighting and a hammered-metal finish, and visitors can drag it to rotate. A flat SVG version shows if 3D is not available."
      },
      {
        "tag": "Motion & Type",
        "title": "Cinematic Intro",
        "text": "A curtain reveal, a letter-by-letter wordmark, soft moving light, and film grain, with Montserrat and Cormorant Garamond for a quiet luxury feel."
      },
      {
        "tag": "Waitlist",
        "title": "Two-Step Signup Form",
        "text": "\"Notify me\" opens name and email fields in place. Input is validated, and a hidden honeypot field filters out spam bots."
      },
      {
        "tag": "Backend",
        "title": "Serverless Signups",
        "text": "Vercel serverless functions store each signup in a Neon Postgres table, which is created automatically on first use. Duplicate emails are rejected."
      },
      {
        "tag": "Email",
        "title": "Automatic Emails with Resend",
        "text": "Each signup triggers a thank-you email to the subscriber and a notification to the brand inbox. Every email carries a one-click unsubscribe link."
      },
      {
        "tag": "Configuration",
        "title": "One Config File",
        "text": "Copy, social links, and an optional launch countdown all live in one config file, so the page can be updated without touching code."
      }
    ],
    "techStack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Three.js",
      "Vercel Serverless Functions",
      "Neon Postgres",
      "Resend"
    ],
    "galleryIntro": "Screenshots of the live page: the signup form and the mobile layout.",
    "gallery": [
      {
        "src": "/assets/images/vayaosa-preview.png",
        "alt": "Vayaosa waitlist form with name and email fields",
        "tag": "Waitlist",
        "title": "Signup Form",
        "text": "The \"Notify me\" button expands into name and email fields without leaving the page."
      },
      {
        "src": "/assets/images/vayaosa/gallery-2.png",
        "alt": "Vayaosa coming soon page on a phone",
        "tag": "Responsive",
        "title": "Mobile Layout",
        "text": "The monogram, wordmark, and form scale down cleanly to phone screens."
      }
    ],
    "cta": {
      "kicker": "See it live",
      "title": "Visit the Launch Page",
      "text": "Drag the monogram and see the signup flow on the live site.",
      "label": "Visit vayaosa.com ↗"
    }
  },
  {
    "slug": "conceptlab",
    "title": "ConceptLab Solutions",
    "metaDescription": "A Next.js marketing website for ConceptLab Solutions, a software company offering legacy modernization, .NET development, integrations, and AI automation.",
    "category": "Company Website Case Study • Next.js",
    "badge": "Live",
    "headline": "A marketing website for a software engineering company that modernizes legacy systems, builds custom .NET applications, connects business software, and adds AI automation.",
    "client": {
      "name": "ConceptLab Solutions",
      "line": "Software engineering company",
      "note": "Modernization, integration, AI automation"
    },
    "role": {
      "title": "Web Designer & Developer",
      "line": "Design, Next.js build, and launch"
    },
    "status": {
      "title": "Completed & Deployed",
      "line": "Live on Vercel"
    },
    "live": {
      "url": "https://conceptlab-gold.vercel.app",
      "label": "conceptlab-gold.vercel.app",
      "note": "Live company website"
    },
    "cover": {
      "src": "/assets/images/conceptlab/cover.png",
      "alt": "ConceptLab Solutions homepage hero: Build new. Modernize existing. Automate smarter.",
      "label": "Homepage"
    },
    "backgroundTitle": "Explaining Technical Services to Business Buyers",
    "background": [
      "ConceptLab Solutions helps businesses keep the software they rely on: modernizing old desktop and WebForms apps, connecting ERP and accounting systems, tuning SQL Server, and adding AI automation. Its buyers are business owners, so the website has to make technical work feel clear and low-risk.",
      "I designed and built a single-page Next.js site that walks visitors from what the company does, to how it works, to real engagement examples, to a contact form, with smooth scrolling, motion, and search-ready metadata throughout."
    ],
    "highlights": [
      {
        "tag": "Hero",
        "title": "Animated Services Orbit",
        "text": "The hero shows the company's services circling on an animated arc, next to an AI automation card that cycles through example agents."
      },
      {
        "tag": "How We Work",
        "title": "Tabbed Capability Panel",
        "text": "A dark \"How we work\" section with tabs for Modernize, Integrate, Database, Custom Apps, AI Automation, and Support, each with a short summary."
      },
      {
        "tag": "Services",
        "title": "Nine Service Cards",
        "text": "A data-driven grid covering legacy modernization, API integration, AI automation, .NET apps, ERP, SQL Server, support, fractional engineering, and consulting."
      },
      {
        "tag": "Engagements",
        "title": "Challenge & Approach Examples",
        "text": "Typical projects, such as moving a desktop app to modern .NET, are shown with the challenge, the approach, and the outcome side by side."
      },
      {
        "tag": "Contact",
        "title": "Project Enquiry Form",
        "text": "A contact form with service selection, posted to a Next.js API route that checks the required fields, plus a 24-hour reply promise."
      },
      {
        "tag": "SEO & Motion",
        "title": "Search-Ready & Smooth",
        "text": "Page metadata, FAQ structured data for search engines, Lenis smooth scrolling, and Framer Motion animations."
      }
    ],
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Lenis",
      "Vercel"
    ],
    "galleryIntro": "Screenshots of the live site: how the company works, engagement examples, and the contact form.",
    "gallery": [
      {
        "src": "/assets/images/conceptlab/gallery-1.png",
        "alt": "How we work section with technology strip and tabbed panel",
        "tag": "How We Work",
        "title": "Capabilities Panel",
        "text": "The technology strip and tabbed panel explaining each kind of work."
      },
      {
        "src": "/assets/images/conceptlab/gallery-2.png",
        "alt": "Modernize without starting over section with engagement examples",
        "tag": "Engagements",
        "title": "Modernization Examples",
        "text": "Typical engagements with the challenge and the approach for each."
      },
      {
        "src": "/assets/images/conceptlab/gallery-3.png",
        "alt": "Start a conversation contact form",
        "tag": "Contact",
        "title": "Enquiry Form",
        "text": "A project enquiry form beside the 24-hour reply promise."
      }
    ],
    "cta": {
      "kicker": "See it live",
      "title": "Visit ConceptLab Solutions",
      "text": "Scroll the full site and explore the services and examples.",
      "label": "Visit the live site ↗"
    }
  },
  {
    "slug": "repairpos",
    "title": "RepairPOS: Mobile Repair Shop App",
    "metaDescription": "An offline Android point-of-sale app for phone repair shops in Pakistan: job intake, thermal slips with QR codes, WhatsApp updates, billing, and reports.",
    "category": "Mobile App Case Study • Flutter",
    "badge": "Android App",
    "headline": "An offline Android point-of-sale app for phone repair shops. Staff log jobs in a few taps, print thermal slips with QR codes, send WhatsApp updates, and track bills, parts, dealer credit, and daily reports, in English or Roman Urdu.",
    "client": {
      "name": "Phone Repair Shops",
      "line": "Pakistan",
      "note": "My own product, licensed per device"
    },
    "role": {
      "title": "Product Designer & Developer",
      "line": "Product design, Flutter app, licensing"
    },
    "status": {
      "title": "Version 1.0",
      "line": "Android 8 and above"
    },
    "availability": {
      "title": "Not Public Yet",
      "note": "Installed as an APK, with a 7-day free trial"
    },
    "cover": {
      "src": "/assets/images/repairpos-hero.png",
      "alt": "RepairPOS jobs list with status filters and daily totals",
      "label": "Jobs Dashboard"
    },
    "backgroundTitle": "Replacing the Paper Register",
    "background": [
      "Many small phone repair shops in Pakistan still track jobs on paper slips and in registers, and update customers by phone call. RepairPOS puts the whole repair cycle in one app: taking a phone in, tracking the repair, billing, and handing it back.",
      "It is built in Flutter for Android and works fully offline with a local SQLite database, so it runs on low-cost phones without internet. Shops can try it free for 7 days, then activate it with a license key tied to their device."
    ],
    "highlights": [
      {
        "tag": "Job Intake",
        "title": "Tap-First Job Form",
        "text": "Brand chips, common faults, IMEI scanning, and a condition checklist let staff log a phone in seconds. Job numbers are assigned automatically."
      },
      {
        "tag": "Printing",
        "title": "Thermal Slips with QR",
        "text": "Prints job slips on 58 mm and 80 mm Bluetooth thermal printers. Each slip has a QR code that opens the job when scanned."
      },
      {
        "tag": "Customer Updates",
        "title": "WhatsApp Messages",
        "text": "Status updates go to customers on WhatsApp through free wa.me links, using editable message templates."
      },
      {
        "tag": "Billing",
        "title": "Bills, Payments & Dealer Credit",
        "text": "Parts, labour, discounts, advance payments, and payment methods including cash, JazzCash, and Easypaisa, plus credit tracking for dealer shops."
      },
      {
        "tag": "Reports",
        "title": "Revenue & Profit Reports",
        "text": "Daily, weekly, monthly, or custom reports with revenue, profit, parts cost, payments by method, and jobs per technician, exportable to PDF."
      },
      {
        "tag": "Operations",
        "title": "Staff, PIN Lock & Backup",
        "text": "Technician accounts, an app PIN lock, one-file backups to share on WhatsApp or Google Drive, and an English or Roman Urdu interface."
      }
    ],
    "techStack": [
      "Flutter",
      "Dart",
      "SQLite",
      "Provider",
      "Material 3",
      "Bluetooth ESC/POS Printing",
      "PDF Generation"
    ],
    "galleryIntro": "Screenshots of the app with sample data: a job and its bill, the intake form, and the phone layout.",
    "gallery": [
      {
        "src": "/assets/images/repairpos-preview.png",
        "alt": "RepairPOS job detail screen with status actions and bill",
        "tag": "Job Tracking",
        "title": "Job Detail & Bill",
        "text": "Move a job through each stage, call or message the customer, and see what is paid and due."
      },
      {
        "src": "/assets/images/repairpos/gallery-2.png",
        "alt": "RepairPOS new job form with brand and fault chips",
        "tag": "Job Intake",
        "title": "New Job Form",
        "text": "Brand and fault chips, IMEI fields with scanning, and a space for what the customer says."
      },
      {
        "src": "/assets/images/repairpos/gallery-3.png",
        "alt": "RepairPOS jobs list and monthly report on phones",
        "tag": "On the Phone",
        "title": "Jobs & Monthly Report",
        "text": "The everyday phone view: active jobs, plus revenue, profit, and payments by method."
      }
    ],
    "cta": {
      "kicker": "Interested?",
      "title": "Get RepairPOS for Your Shop",
      "text": "Message me for a demo or a trial copy of the app.",
      "label": "Message on WhatsApp ↗",
      "url": "https://wa.me/923237858574"
    }
  },
  {
    "slug": "airways",
    "title": "Airways Travel & Tours",
    "metaDescription": "A multi-page website for a Karachi travel agency: scroll-driven animations, destinations, visa services, and Hajj & Umrah packages.",
    "category": "Business Website Case Study • Travel",
    "badge": "Live",
    "headline": "A premium website for a Karachi travel agency, covering international flights, holiday packages, Hajj & Umrah, Ziyarat tours, and visa assistance, with a cinematic scroll-driven homepage.",
    "client": {
      "name": "Airways Travel & Tours",
      "line": "Karachi, Pakistan",
      "note": "Flights, holidays, Hajj & Umrah, visas"
    },
    "role": {
      "title": "Web Designer & Developer",
      "line": "Design, build, and launch"
    },
    "status": {
      "title": "Completed & Deployed",
      "line": "Production website"
    },
    "live": {
      "url": "https://airwaystravelandtours.com",
      "label": "airwaystravelandtours.com",
      "note": "Live business website"
    },
    "cover": {
      "src": "/assets/images/airways/cover.png",
      "alt": "Airways Travel & Tours homepage with a plane above the clouds",
      "label": "Homepage"
    },
    "backgroundTitle": "A Premium Online Home for a Travel Agency",
    "background": [
      "Airways Travel & Tours is a Karachi-based agency offering flights, holiday packages, Hajj and Umrah, Ziyarat tours, and visa assistance. It needed a website that feels as premium as the trips it sells, and that helps visitors find a service and send an enquiry quickly.",
      "I designed and built a multi-page site with a cinematic, scroll-driven homepage, dedicated service pages, a destinations guide, a visa directory, and FAQs, written in hand-coded HTML, CSS, and JavaScript with GSAP animation."
    ],
    "highlights": [
      {
        "tag": "Scroll Storytelling",
        "title": "Cinematic Flight Animation",
        "text": "GSAP ScrollTrigger and Lenis smooth scrolling lift the hero from the horizon into the clouds, then slide the showcase panels and cards into place."
      },
      {
        "tag": "Destinations",
        "title": "Destination Guide & Enquiries",
        "text": "A data-driven bento grid of destinations. Each opens a detail panel with an enquiry form for travel date and number of travellers."
      },
      {
        "tag": "Visa Services",
        "title": "Searchable Visa Directory",
        "text": "A searchable grid of visa destinations with flags, fees in PKR, and processing times, built from a reusable dataset."
      },
      {
        "tag": "Pilgrimage",
        "title": "Hajj, Umrah & Ziyarat Pages",
        "text": "Dedicated pages for pilgrimage packages and guided heritage tours, each with a private itinerary request form."
      },
      {
        "tag": "Micro-interactions",
        "title": "Luxury Details",
        "text": "A scroll progress bar, floating contact button, back-to-top button, 3D card tilt, and ripple effects across every page."
      },
      {
        "tag": "Content & SEO",
        "title": "Trust & Search Basics",
        "text": "Partner brand showcase, FAQs, a contact page with the Karachi office, and unique titles and descriptions on every page."
      }
    ],
    "techStack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "GSAP",
      "ScrollTrigger",
      "Lenis",
      "Vercel"
    ],
    "galleryIntro": "Screenshots of the live site: visa services, the Hajj & Umrah page, and the destinations guide.",
    "gallery": [
      {
        "src": "/assets/images/airways/gallery-1.png",
        "alt": "Airways international visa services page with country cards",
        "tag": "Visa Services",
        "title": "Visa Directory",
        "text": "Search destinations and compare visa fees and processing times."
      },
      {
        "src": "/assets/images/airways/gallery-2.png",
        "alt": "Airways Hajj and Umrah page",
        "tag": "Pilgrimage",
        "title": "Hajj & Umrah",
        "text": "A calm, reverent page for pilgrimage packages and itinerary requests."
      },
      {
        "src": "/assets/images/airways/gallery-3.png",
        "alt": "Airways top travel destinations page",
        "tag": "Destinations",
        "title": "Destinations Guide",
        "text": "Featured international destinations with enquiry forms."
      }
    ],
    "cta": {
      "kicker": "Ready to explore?",
      "title": "Visit the Live Website",
      "text": "Scroll the homepage animation and browse the service pages on the live domain.",
      "label": "Visit airwaystravelandtours.com ↗"
    }
  },
  {
    "slug": "valorant-poster-generator",
    "title": "Valorant Poster Generator",
    "metaDescription": "A Python tool that turns Google Sheet rows into finished Valorant Night Market posters, with a web dashboard and drag-and-drop layout editor.",
    "category": "Automation Tool Case Study • Python",
    "badge": "Local Tool",
    "headline": "A poster studio that reads account rows from a Google Sheet, finds the matching weapon-skin artwork, and renders finished Night Market banners, with a web dashboard and a drag-and-drop layout editor.",
    "client": {
      "name": "Internal Tool",
      "line": "Valorant Night Market posters",
      "note": "Turns a spreadsheet into finished posters"
    },
    "role": {
      "title": "Developer",
      "line": "Python app and layout editor"
    },
    "status": {
      "title": "Completed",
      "line": "Runs locally on Windows"
    },
    "live": {
      "url": "https://github.com/faizfalki999/Valorant_poster_maker",
      "label": "View on GitHub",
      "heading": "Source Code",
      "note": "Public repository"
    },
    "cover": {
      "src": "/assets/images/valorant-poster-cover.jpg",
      "alt": "Valorant Night Market poster generator showcase",
      "label": "Project Showcase"
    },
    "backgroundTitle": "From Spreadsheet to Finished Poster",
    "background": [
      "Night Market posters show off a Valorant account's discounted weapon skins and prices. Making each one by hand means finding the right skin artwork, placing it on a template, and typing the prices, again and again.",
      "This tool automates the whole job. It reads rows from a Google Sheet, finds the matching skin artwork, and composites finished banners onto single, double, and triple templates. A browser dashboard and layout editor give full control over the result."
    ],
    "highlights": [
      {
        "tag": "Data Source",
        "title": "Google Sheets Integration",
        "text": "Reads account rows through a Google service account, with a short cache and a one-click refresh."
      },
      {
        "tag": "Validation",
        "title": "Row Checks Before Rendering",
        "text": "Problem rows are flagged inline: errors for missing artwork or too many skins, and warnings for things like shifted price columns."
      },
      {
        "tag": "Generation",
        "title": "Preview, Batch & Download",
        "text": "Preview a poster in memory, generate one, or render every valid row in the background with a progress bar, then download them all as a zip."
      },
      {
        "tag": "Layout Editor",
        "title": "Drag-and-Drop Editor",
        "text": "Drag the gun and labels on a live preview from the real renderer. Adjust rotation, scale, font size, colour, alignment, outline, and layer order, then save per template."
      },
      {
        "tag": "Templates",
        "title": "Self-Detecting Templates",
        "text": "Card positions are detected from the template artwork, and one card layout applies to the double and triple templates too, so new designs need no code changes."
      },
      {
        "tag": "Workflow",
        "title": "One-Click Setup & CLI",
        "text": "A run script sets up Python and opens the dashboard. A command line mode lists rows, checks them, and generates posters in bulk."
      }
    ],
    "techStack": [
      "Python",
      "Flask",
      "Pillow",
      "NumPy",
      "gspread",
      "Google Sheets API",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "galleryIntro": "Screenshots of the tool: the dashboard, the layout editor, and the add-row form.",
    "gallery": [
      {
        "src": "/assets/images/valorant-poster-preview.png",
        "alt": "Poster generator dashboard listing sheet rows and their status",
        "tag": "Dashboard",
        "title": "Rows & Batch Actions",
        "text": "Every sheet row with its validation status and generate controls."
      },
      {
        "src": "/assets/images/valorant-poster-editor.png",
        "alt": "Layout editor with a double poster preview",
        "tag": "Layout Editor",
        "title": "Live Layout Editor",
        "text": "Position the guns and labels directly on the rendered poster."
      },
      {
        "src": "/assets/images/valorant-poster-modal.png",
        "alt": "Form for adding a poster row",
        "tag": "Data Entry",
        "title": "Add Poster Row",
        "text": "Add skins, prices, and discounts for a new poster."
      }
    ],
    "cta": {
      "kicker": "Want the details?",
      "title": "Browse the Source Code",
      "text": "See the compositor, the editor, and setup instructions on GitHub.",
      "label": "View on GitHub ↗"
    }
  },
  {
    "slug": "printprox",
    "title": "PrintProx Kiosk",
    "metaDescription": "A self-service printing kiosk: customers scan a QR code, upload a document from their phone, choose print settings, and pay with a mobile wallet.",
    "category": "Kiosk System Case Study • Node.js",
    "badge": "Completed",
    "headline": "A self-service printing kiosk. Customers scan a QR code, upload a document from their phone, choose print settings, see the price, and pay with a mobile wallet, while the kiosk updates in real time.",
    "client": {
      "name": "Self-Service Printing",
      "line": "Kiosk system",
      "note": "Print shops and public spaces"
    },
    "role": {
      "title": "Full-Stack Developer",
      "line": "Kiosk app, upload flow, backend"
    },
    "status": {
      "title": "Completed",
      "line": "Runs on a local network"
    },
    "availability": {
      "title": "Private Project",
      "note": "Source code not public"
    },
    "cover": {
      "src": "/assets/images/printprox-kiosk.png",
      "alt": "PrintProx kiosk screen with a QR code to scan",
      "label": "Kiosk Screen"
    },
    "backgroundTitle": "Printing Without a Counter",
    "background": [
      "Printing a document at a shop usually means emailing it to staff or handing over a USB drive. PrintProx lets customers do it themselves: scan a code at the kiosk and send the file straight from their phone.",
      "The kiosk shows a QR code linked to a one-time session. The phone opens an upload page, the customer picks their settings and pays, and the kiosk follows each step live over WebSockets."
    ],
    "highlights": [
      {
        "tag": "Sessions",
        "title": "QR Code Sessions",
        "text": "Each QR code opens a unique upload session and refreshes every five minutes, so a code cannot be reused later."
      },
      {
        "tag": "Upload",
        "title": "Upload from Any Phone",
        "text": "No app needed: the phone camera opens a mobile upload page that accepts PDF, DOCX, JPG, and PNG files up to 25 MB."
      },
      {
        "tag": "Print Settings",
        "title": "Customer-Chosen Options",
        "text": "Black-and-white or colour, number of copies, A4 or Letter, and single- or double-sided printing."
      },
      {
        "tag": "Pricing",
        "title": "Automatic Page Counting",
        "text": "Pages are counted automatically after upload, and the price is calculated from the chosen settings."
      },
      {
        "tag": "Payments",
        "title": "Mobile Wallet Payments",
        "text": "Customers pay through a mobile payment gateway before the job prints."
      },
      {
        "tag": "Real Time",
        "title": "Live Kiosk Status",
        "text": "WebSockets keep the kiosk screen in sync with the customer's phone, and jobs are recorded in SQLite."
      }
    ],
    "techStack": [
      "Node.js",
      "Express",
      "WebSockets",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "galleryIntro": "The two sides of the system: the kiosk screen and the phone upload page.",
    "gallery": [
      {
        "src": "/assets/images/printprox-upload.png",
        "alt": "PrintProx phone upload page with print settings",
        "tag": "Customer Phone",
        "title": "Upload & Print Settings",
        "text": "Choose a file, set colour, copies, paper size, and sides, then get a price."
      },
      {
        "src": "/assets/images/printprox-kiosk.png",
        "alt": "PrintProx kiosk screen ready to scan",
        "tag": "Kiosk",
        "title": "Ready to Scan",
        "text": "The kiosk waits for a scan, with the session link and refresh timer."
      }
    ],
    "cta": {
      "kicker": "Interested?",
      "title": "Want a Kiosk Like This?",
      "text": "Message me to talk about a self-service printing setup.",
      "label": "Message on WhatsApp ↗",
      "url": "https://wa.me/923237858574"
    }
  },
  {
    "slug": "betryd",
    "title": "Betryd Studio",
    "metaDescription": "A coming-soon page for a streetwear creative studio, with a clickable 3D logo, an early-access signup modal, Postgres storage, and welcome emails.",
    "category": "Brand Launch Page • React",
    "badge": "Live",
    "headline": "A playful coming-soon page for a streetwear creative studio. Clicking the 3D logo opens an early-access signup, and every signup is saved to a database and gets a welcome email.",
    "client": {
      "name": "Betryd Studio",
      "line": "Streetwear creative studio",
      "note": "Pre-launch early access list"
    },
    "role": {
      "title": "Web Designer & Developer",
      "line": "Design, React build, backend"
    },
    "status": {
      "title": "Completed & Deployed",
      "line": "Collecting early-access signups"
    },
    "live": {
      "url": "https://www.betryd.com",
      "label": "betryd.com",
      "note": "Live pre-launch page"
    },
    "cover": {
      "src": "/assets/images/betryd/cover.png",
      "alt": "Betryd Studio coming soon page with the bd logo",
      "label": "Landing Page"
    },
    "backgroundTitle": "A Coming-Soon Page with Personality",
    "background": [
      "Betryd Studio is a streetwear creative studio getting ready to launch. It needed a holding page that shows off the brand's playful character while collecting early-access signups.",
      "I built it in React and TypeScript around an interactive 3D \"bd\" logo. Clicking the logo opens a signup modal, and a serverless backend saves each signup to Postgres and sends a welcome email."
    ],
    "highlights": [
      {
        "tag": "3D Logo",
        "title": "Interactive Three.js Logo",
        "text": "The \"bd\" mark is rendered in 3D and reacts to the visitor. Clicking it opens the signup modal."
      },
      {
        "tag": "Signup",
        "title": "Early-Access Modal",
        "text": "Name and email signup with a confetti celebration on success and friendly handling of emails that are already on the list."
      },
      {
        "tag": "Sound Design",
        "title": "Sound Effects",
        "text": "Spin and pop-up sounds add character, with a mute toggle in the footer."
      },
      {
        "tag": "Mobile",
        "title": "Pull-to-Refresh",
        "text": "A custom pull-to-refresh gesture with its own sound, plus a layout that adapts to phone screens."
      },
      {
        "tag": "Backend",
        "title": "Postgres & Welcome Emails",
        "text": "A Vercel serverless function stores signups in Neon Postgres and sends a welcome email through Resend."
      },
      {
        "tag": "Tooling",
        "title": "Modern React Stack",
        "text": "Vite, TypeScript, Tailwind CSS 4, and Framer Motion, with an error boundary fallback and Vercel Analytics."
      }
    ],
    "techStack": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Three.js",
      "Framer Motion",
      "Neon Postgres",
      "Resend",
      "Vercel"
    ],
    "galleryIntro": "Screenshots of the live page: the signup modal and the mobile layout.",
    "gallery": [
      {
        "src": "/assets/images/betryd-signup-modal.png",
        "alt": "Betryd Studio sign up for updates modal",
        "tag": "Signup",
        "title": "Early-Access Modal",
        "text": "Opens when visitors click the logo."
      },
      {
        "src": "/assets/images/betryd/gallery-2.png",
        "alt": "Betryd Studio page on a phone",
        "tag": "Responsive",
        "title": "Mobile Layout",
        "text": "The logo and contact links on a phone screen."
      }
    ],
    "cta": {
      "kicker": "See it live",
      "title": "Visit Betryd Studio",
      "text": "Click the logo and try the signup on the live site.",
      "label": "Visit betryd.com ↗"
    }
  },
  {
    "slug": "haseeb-portfolio",
    "title": "Haseeb Ali Portfolio",
    "metaDescription": "A dark, editorial portfolio website for graphic designer and video editor Haseeb Ali, with project lightboxes and one-click contact.",
    "category": "Portfolio Website • Personal Brand",
    "badge": "Live",
    "headline": "A dark, editorial portfolio for a graphic designer and video editor, with poster-style typography, crimson accents, glassmorphic cards, and an interactive project lightbox.",
    "client": {
      "name": "Haseeb Ali",
      "line": "Islamabad, Pakistan",
      "note": "Graphic designer & video editor"
    },
    "role": {
      "title": "Web Designer & Developer",
      "line": "Design, build, and launch"
    },
    "status": {
      "title": "Completed & Deployed",
      "line": "Live portfolio"
    },
    "live": {
      "url": "https://haseeb-creative.vercel.app",
      "label": "haseeb-creative.vercel.app",
      "note": "Live portfolio website"
    },
    "cover": {
      "src": "/assets/images/haseeb/cover.png",
      "alt": "Haseeb Ali portfolio hero with giant PORTFOLIO title",
      "label": "Hero Section"
    },
    "backgroundTitle": "An Editorial Portfolio for a Visual Designer",
    "background": [
      "Haseeb Ali is a graphic designer and video editor based in Islamabad. The portfolio needed to look like a piece of design work in its own right, while making it easy for clients to see the work and get in touch.",
      "I designed and built a single-page site with a moody black-and-maroon palette, a poster-style hero, and clear sections for services, process, featured work, and contact, in plain HTML, CSS, and JavaScript."
    ],
    "highlights": [
      {
        "tag": "Hero",
        "title": "Poster-Style Hero",
        "text": "A giant condensed \"PORTFOLIO\" headline, three-column editorial layout, rotating emblem badge, and stat counters."
      },
      {
        "tag": "Services",
        "title": "What I Do",
        "text": "Five service cards: graphic design, video editing, promotional banners, layout and editorial, and product creatives."
      },
      {
        "tag": "Process",
        "title": "Five-Step Workflow",
        "text": "A numbered timeline from brief and research through to final delivery, so clients know what to expect."
      },
      {
        "tag": "Featured Work",
        "title": "Project Lightboxes",
        "text": "Featured projects open in modal lightboxes with larger images and project details."
      },
      {
        "tag": "About",
        "title": "About, Tools & Testimonial",
        "text": "A portrait, core strengths, software badges from Photoshop to Figma, and a client testimonial."
      },
      {
        "tag": "Contact",
        "title": "One-Click Contact",
        "text": "Copy the email address in one click, plus QR code cards that link to LinkedIn and Behance."
      }
    ],
    "techStack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Clipboard API",
      "Google Fonts",
      "Vercel"
    ],
    "galleryIntro": "Screenshots of the live site: services, process and featured work, and the about and contact sections.",
    "gallery": [
      {
        "src": "/assets/images/haseeb/gallery-1.png",
        "alt": "What I Do services section",
        "tag": "Services",
        "title": "What I Do",
        "text": "Service cards with short descriptions and tags."
      },
      {
        "src": "/assets/images/haseeb/gallery-2.png",
        "alt": "My Process timeline and Featured Work grid",
        "tag": "Work",
        "title": "Process & Featured Work",
        "text": "The workflow timeline beside the featured project grid."
      },
      {
        "src": "/assets/images/haseeb/gallery-3.png",
        "alt": "About Me, Tools, and Let's Collaborate sections",
        "tag": "About & Contact",
        "title": "About & Contact",
        "text": "Bio, tools, testimonial, and QR code contact cards."
      }
    ],
    "cta": {
      "kicker": "See it live",
      "title": "Visit the Portfolio",
      "text": "Open the project lightboxes and try the contact section on the live site.",
      "label": "Visit the live site ↗"
    }
  },
  {
    "slug": "taqi-portfolio",
    "title": "Taqi Haider Portfolio",
    "metaDescription": "A multi-page portfolio for multimedia designer Taqi Haider, with discipline pages, video playback, and a Firebase admin area for uploading new work.",
    "category": "Portfolio Website • Firebase CMS",
    "badge": "Live",
    "headline": "A bold, grid-editorial portfolio for a multimedia designer, with a page for each discipline and a private admin area for uploading new projects without touching code.",
    "client": {
      "name": "Taqi Haider",
      "line": "Multimedia designer",
      "note": "Branding, 2D animation, video editing"
    },
    "role": {
      "title": "Web Designer & Developer",
      "line": "Design, build, and admin CMS"
    },
    "status": {
      "title": "Completed & Deployed",
      "line": "Live portfolio with CMS"
    },
    "live": {
      "url": "https://taqis-protfolio.vercel.app",
      "label": "taqis-protfolio.vercel.app",
      "note": "Live portfolio website"
    },
    "cover": {
      "src": "/assets/images/taqi/cover.png",
      "alt": "Taqi Haider portfolio homepage",
      "label": "Homepage"
    },
    "backgroundTitle": "A Portfolio the Owner Can Update",
    "background": [
      "Taqi Haider is a multimedia designer working across branding, 2D animation, and video editing. The portfolio needed to present all three disciplines with a bold editorial look, and let Taqi add new work without editing code.",
      "I built a multi-page site with a page for each discipline, plus a private admin area. After signing in, Taqi can upload projects, edit their details, and change thumbnails, and the live site shows the changes straight away."
    ],
    "highlights": [
      {
        "tag": "Design",
        "title": "Grid-Editorial Look",
        "text": "Oversized display type, a grid-paper background, and the BB Torsos Pro typeface give the site a streetwear-poster feel."
      },
      {
        "tag": "Structure",
        "title": "A Page per Discipline",
        "text": "Separate pages for Branding & Graphic Design, 2D Animation & Explainers, and Video Editing & Post-Production."
      },
      {
        "tag": "Video",
        "title": "Built-In Video Player",
        "text": "Animation and video projects open in a modal player, so visitors can watch without leaving the page."
      },
      {
        "tag": "Admin",
        "title": "Secure Admin Login",
        "text": "A private admin area protected by Firebase Authentication email and password sign-in."
      },
      {
        "tag": "CMS",
        "title": "Project Upload Portal",
        "text": "Upload new projects with media stored on Cloudinary and details in Cloud Firestore, then edit details and thumbnails later."
      },
      {
        "tag": "Security",
        "title": "Locked-Down Database Rules",
        "text": "Firestore rules let anyone view projects but only the signed-in admin change them. The CV download link is also managed from the admin area."
      }
    ],
    "techStack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Firebase Authentication",
      "Cloud Firestore",
      "Cloudinary",
      "Vercel"
    ],
    "galleryIntro": "Screenshots of the live discipline pages.",
    "gallery": [
      {
        "src": "/assets/images/taqi/gallery-1.png",
        "alt": "Branding and Graphic Design page",
        "tag": "Branding",
        "title": "Branding & Graphic Design",
        "text": "Brand identities, packaging, and art direction projects."
      },
      {
        "src": "/assets/images/taqi/gallery-2.png",
        "alt": "2D Animation and Explainers page",
        "tag": "Animation",
        "title": "2D Animation & Explainers",
        "text": "Explainer and product animation projects with video playback."
      },
      {
        "src": "/assets/images/taqi/gallery-3.png",
        "alt": "Video Editing and Post-Production page",
        "tag": "Video",
        "title": "Video Editing",
        "text": "Short films, reels, and commercial edits."
      }
    ],
    "cta": {
      "kicker": "See it live",
      "title": "Visit the Portfolio",
      "text": "Browse each discipline page and play the videos on the live site.",
      "label": "Visit the live site ↗"
    }
  }

];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
