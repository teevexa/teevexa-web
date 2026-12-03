// Single source of truth for the SEO of every static public page.
// Used by: the <SEO route="..."/> component, the sitemap generator and the build-time prerender.
// Keep titles <= 60 characters and descriptions between 110 and 160 (enforced by src/test/seo.test.ts).

import { prototypeFaqs, contactFaqGroups } from "../content/faqs";
import {
  CYBERGUARD_REPO, FIELD_PLAY_URL, IOT_CUSTODIAN_REPO, TEEDESK_REPO, TRACE_PLAY_URL,
  androidAppLd, faqLd, openSourceLd, serviceLd, webPageLd, type JsonLd,
} from "./site";

export interface PageMeta {
  title: string;
  description: string;
  /** Short label used in breadcrumbs (defaults to the last part of the title). */
  crumb?: string;
  noindex?: boolean;
  changefreq?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
  jsonLd?: JsonLd[];
}

const contactFaqs = contactFaqGroups.flatMap((g) => g.items);

export const PAGES: Record<string, PageMeta> = {
  "/": {
    title: "Teevexa | Custom Software, AI Solutions & Automation",
    description:
      "Teevexa builds its own products, including Teevexa Trace and Field, plus custom software, AI solutions and automation for organisations worldwide.",
    crumb: "Home",
    changefreq: "weekly",
    priority: 1.0,
  },

  // ── Services ──
  "/services": {
    title: "Technology Services: Software, AI & Automation | Teevexa",
    description:
      "Custom software, AI solutions, business process automation, web and mobile apps, e-commerce and enterprise systems for organisations of every size.",
    crumb: "Services",
    changefreq: "monthly",
    priority: 0.9,
  },
  "/services/custom-software-development": {
    title: "Custom Software Development Company | Teevexa",
    description:
      "Bespoke software applications, enterprise systems, business platforms, management systems and portals engineered for your specific operational needs.",
    crumb: "Custom Software Development",
    changefreq: "monthly",
    priority: 0.8,
    jsonLd: [serviceLd("Custom Software Development", "Bespoke software applications, enterprise systems and digital platforms tailored to specific operational requirements.", "/services/custom-software-development")],
  },
  "/services/ai-agents": {
    title: "Artificial Intelligence Solutions | Teevexa",
    description:
      "AI-powered applications, intelligent assistants, AI agents and machine learning solutions. Open-source models, on-premise or cloud, no per-query AI fees.",
    crumb: "Artificial Intelligence Solutions",
    changefreq: "monthly",
    priority: 0.8,
    jsonLd: [serviceLd("Artificial Intelligence Solutions", "AI-powered applications, intelligent assistants, AI agents and machine learning solutions.", "/services/ai-agents")],
  },
  "/services/business-process-automation": {
    title: "Business Process Automation Services | Teevexa",
    description:
      "Automate repetitive processes, approvals, reporting and system integrations. Reduce manual work and improve efficiency across your operations.",
    crumb: "Business Process Automation",
    changefreq: "monthly",
    priority: 0.8,
    jsonLd: [serviceLd("Business Process Automation", "Automation of operational workflows, approvals, reporting and system integrations.", "/services/business-process-automation")],
  },
  "/services/web-development": {
    title: "Custom Web Development Services | Teevexa",
    description:
      "High-performance web applications, from corporate websites to complex SaaS platforms. API-first architecture, headless CMS, SEO and Core Web Vitals built in.",
    crumb: "Web Development",
    changefreq: "monthly",
    priority: 0.8,
    jsonLd: [serviceLd("Web Development", "High-performance custom web applications and SaaS platforms.", "/services/web-development")],
  },
  "/services/mobile-development": {
    title: "Mobile Application Development Company | Teevexa",
    description:
      "Cross-platform iOS and Android apps with native performance, offline-first sync and push notifications. We ship our own apps on Google Play too.",
    crumb: "Mobile Application Development",
    changefreq: "monthly",
    priority: 0.8,
    jsonLd: [serviceLd("Mobile Application Development", "Cross-platform iOS and Android apps with offline-first capabilities.", "/services/mobile-development")],
  },
  "/services/e-commerce-systems": {
    title: "E-Commerce & Digital Platforms | Teevexa",
    description:
      "Online stores, marketplaces and digital commerce platforms with Stripe, PayPal, Pesapal, Paystack, Flutterwave and M-Pesa payment integrations.",
    crumb: "E-Commerce & Digital Platforms",
    changefreq: "monthly",
    priority: 0.8,
    jsonLd: [serviceLd("E-Commerce & Digital Platforms", "Commerce platforms with global and regional payment integrations.", "/services/e-commerce-systems")],
  },
  "/services/enterprise-software": {
    title: "Enterprise & Institutional Solutions | Teevexa",
    description:
      "Custom ERP, CRM, institutional portals and workflow management systems for organisations, corporations and public institutions.",
    crumb: "Enterprise & Institutional Solutions",
    changefreq: "monthly",
    priority: 0.8,
    jsonLd: [serviceLd("Enterprise & Institutional Solutions", "Custom ERP, CRM and institutional systems for organisations of every size.", "/services/enterprise-software")],
  },
  "/services/ui-ux-design": {
    title: "UI/UX & Product Design Services | Teevexa",
    description:
      "Research-driven product design: user research, design systems, interactive prototypes and WCAG 2.2 AA accessibility across devices and markets.",
    crumb: "UI/UX & Product Design",
    changefreq: "monthly",
    priority: 0.8,
    jsonLd: [serviceLd("UI/UX & Product Design", "Research-driven design systems, prototypes and accessible interfaces.", "/services/ui-ux-design")],
  },
  "/prototype-to-production": {
    title: "Application Audit & Production Readiness | Teevexa",
    description:
      "Audit, harden and deploy an existing application, including AI-built prototypes. Security, payments, performance and 30 days of support included.",
    crumb: "Prototype to Production",
    changefreq: "monthly",
    priority: 0.7,
    jsonLd: [
      serviceLd("Application Audit and Production Readiness", "Security hardening, payments, deployment and support for existing applications and AI-built prototypes.", "/prototype-to-production"),
      faqLd(prototypeFaqs),
    ],
  },

  // ── Conversion pages ──
  "/start-project": {
    title: "Get a Quote for Your Software Project | Teevexa",
    description:
      "Describe your project in your own words, answer five quick questions and get a tailored quote by email within 24 hours. No account needed.",
    crumb: "Get a Quote",
    changefreq: "monthly",
    priority: 0.9,
  },
  "/book-consultation": {
    title: "Book a Free 20-Minute Consultation | Teevexa",
    description:
      "Schedule a free 20-minute video call with the Teevexa team to discuss your goals, challenges and the best way to build your product. Any time zone.",
    crumb: "Book a Consultation",
    changefreq: "monthly",
    priority: 0.7,
  },
  "/contact": {
    title: "Contact Teevexa | Software Development Team, Nairobi",
    description:
      "Talk to the Teevexa team in Nairobi. Send a message, book a free call or start a project. We reply within one business day, worldwide.",
    crumb: "Contact",
    changefreq: "monthly",
    priority: 0.7,
    jsonLd: [webPageLd("ContactPage", "Contact Teevexa", "Contact the Teevexa team.", "/contact"), faqLd(contactFaqs)],
  },

  // ── Company ──
  "/about": {
    title: "About Teevexa | Technology Engineering Company",
    description:
      "Teevexa is a Nairobi-born technology company that builds its own software products and delivers custom software, AI solutions and automation worldwide.",
    crumb: "About",
    changefreq: "monthly",
    priority: 0.7,
    jsonLd: [webPageLd("AboutPage", "About Teevexa", "About Teevexa Ltd, a Nairobi-born technology engineering company.", "/about")],
  },
  "/products": {
    title: "Teevexa Products: Live, Open Source & In Development",
    description:
      "Teevexa's own products: Trace and Field (live on Google Play), open-source TeeDesk, CyberGuard AI and IoT Custodian, plus five new SaaS products in development.",
    crumb: "Products",
    changefreq: "weekly",
    priority: 0.8,
    jsonLd: [webPageLd("CollectionPage", "Products", "Live, open-source and in-development products built by Teevexa.", "/products")],
  },
  "/insights": {
    title: "Engineering Blog & Insights | Teevexa",
    description:
      "Articles from the Teevexa engineering team on software architecture, AI, mobile development, cloud and building software that lasts.",
    crumb: "Insights",
    changefreq: "weekly",
    priority: 0.8,
  },
  "/careers": {
    title: "Careers at Teevexa | Software Engineering Jobs",
    description:
      "Explore open roles at Teevexa in Nairobi and remote. Build custom software, AI solutions and supply chain products with a senior engineering team.",
    crumb: "Careers",
    changefreq: "weekly",
    priority: 0.6,
  },
  "/accessibility": {
    title: "Accessibility Statement | Teevexa",
    description:
      "Teevexa's commitment to making teevexa.com usable by everyone: our WCAG 2.2 AA goals, what we do, known limitations and how to report a barrier.",
    crumb: "Accessibility",
    changefreq: "yearly",
    priority: 0.3,
  },

  // ── Products ──
  "/teevexa-trace": {
    title: "Teevexa Trace | Supply Chain Traceability App",
    description:
      "Track, verify and certify products from source to shelf. QR verification, blockchain anchoring, certificates and compliance reports. Free on Google Play.",
    crumb: "Teevexa Trace",
    changefreq: "monthly",
    priority: 0.8,
    jsonLd: [androidAppLd("Teevexa Trace", "Supply chain traceability and verification for producers, exporters and buyers.", "/teevexa-trace", TRACE_PLAY_URL)],
  },
  "/teevexa-field": {
    title: "Teevexa Field | Offline Field Data Collection App",
    description:
      "Offline-first app for supply chain field agents: log events, scan QR codes and capture GPS and photo evidence with no internet. Free on Google Play.",
    crumb: "Teevexa Field",
    changefreq: "monthly",
    priority: 0.7,
    jsonLd: [androidAppLd("Teevexa Field", "Offline-first app for supply chain field agents.", "/teevexa-field", FIELD_PLAY_URL)],
  },
  "/pricing": {
    title: "Teevexa Trace & Field Pricing | Free While We Launch",
    description:
      "Teevexa Trace and Teevexa Field are free to use while we launch. Download on Google Play, or talk to us about API, white-label and enterprise needs.",
    crumb: "Pricing",
    changefreq: "monthly",
    priority: 0.6,
  },
  "/verify": {
    title: "Verify a Product Batch | Teevexa Trace",
    description:
      "Enter a batch ID to view a product's supply chain journey, GPS-tracked events and blockchain-anchored provenance records. No account required.",
    crumb: "Verify a Batch",
    changefreq: "monthly",
    priority: 0.5,
  },
  "/api-docs": {
    title: "Teevexa Trace API Docs | Batch Verification API",
    description:
      "REST API for batch provenance verification: trust scores, events and blockchain anchors. Integrate supply chain transparency into retail and compliance flows.",
    crumb: "API Docs",
    changefreq: "monthly",
    priority: 0.5,
  },

  // ── Open source ──
  "/open-source": {
    title: "Open-Source Projects by Teevexa",
    description:
      "Open-source projects by Teevexa for developers to use and contribute to: TeeDesk AI customer support, CyberGuard AI threat detection and IoT Custodian.",
    crumb: "Open Source",
    changefreq: "monthly",
    priority: 0.6,
  },
  "/teedesk": {
    title: "TeeDesk | Open-Source AI Customer Support Platform",
    description:
      "Open-source AI support platform: chat widget, admin dashboard, RAG knowledge base, ticket triage, sentiment analysis and WhatsApp. Runs local LLMs via Ollama.",
    crumb: "TeeDesk",
    changefreq: "monthly",
    priority: 0.6,
    jsonLd: [openSourceLd("TeeDesk", "Open-source AI-powered customer support platform.", "/teedesk", TEEDESK_REPO, "Python")],
  },
  "/cyberguard-ai": {
    title: "CyberGuard AI | Open-Source Threat Detection",
    description:
      "Open-source AI threat detection for small teams: ML anomaly scoring on network traffic, Slack, email and webhook alerts, and a local AI triage assistant.",
    crumb: "CyberGuard AI",
    changefreq: "monthly",
    priority: 0.6,
    jsonLd: [openSourceLd("CyberGuard AI", "AI-enhanced cybersecurity threat detector.", "/cyberguard-ai", CYBERGUARD_REPO, "Python", "https://www.apache.org/licenses/LICENSE-2.0")],
  },
  "/iot-custodian": {
    title: "IoT Custodian | Open-Source Device Monitoring",
    description:
      "Open-source real-time IoT device monitoring, anomaly detection and incident response for organisations running fleets of connected devices.",
    crumb: "IoT Custodian",
    changefreq: "monthly",
    priority: 0.6,
    jsonLd: [openSourceLd("IoT Custodian", "Open-source device monitoring, anomaly detection and incident response.", "/iot-custodian", IOT_CUSTODIAN_REPO, "TypeScript", "https://opensource.org/license/mit/")],
  },

  // ── Commercial products in development ──
  "/products/teeflow": {
    title: "TeeFlow | Integrated Business Management Platform",
    description:
      "TeeFlow connects CRM, sales, inventory and finance in one platform for retail and wholesale SMEs. In development. Join the waitlist.",
    crumb: "TeeFlow",
    changefreq: "monthly",
    priority: 0.5,
  },
  "/products/teeconnect": {
    title: "TeeConnect | Membership & Organisation Management",
    description:
      "TeeConnect helps associations, clubs and community organisations manage membership, dues and events. In development. Join the waitlist.",
    crumb: "TeeConnect",
    changefreq: "monthly",
    priority: 0.5,
  },
  "/products/teeservice": {
    title: "TeeService | Field Service Management",
    description:
      "TeeService gives field service businesses a shared record of jobs, technicians and customer history. In development. Join the waitlist.",
    crumb: "TeeService",
    changefreq: "monthly",
    priority: 0.5,
  },
  "/products/teeschool": {
    title: "TeeSchool | School Management Information System",
    description:
      "TeeSchool brings student records, attendance and fee tracking into one system for schools. In development. Join the waitlist.",
    crumb: "TeeSchool",
    changefreq: "monthly",
    priority: 0.5,
  },
  "/products/teefleet": {
    title: "TeeFleet | Fleet & Transport Management",
    description:
      "TeeFleet supports fleet operations and digital fare collection for transport SACCOs and operators. In development. Join the waitlist.",
    crumb: "TeeFleet",
    changefreq: "monthly",
    priority: 0.5,
  },

  // ── Not indexed (kept out of the sitemap) ──
  "/legal/privacy-policy": {
    title: "Privacy Policy | Teevexa",
    description: "How Teevexa collects, uses and protects your personal data, and the rights you have over it.",
    crumb: "Privacy Policy",
    noindex: true,
  },
  "/legal/terms-of-service": {
    title: "Terms of Service | Teevexa",
    description: "The terms governing the use of Teevexa's website, products and services.",
    crumb: "Terms of Service",
    noindex: true,
  },
  "/legal/cookies": {
    title: "Cookie Policy | Teevexa",
    description: "How Teevexa uses cookies and similar technologies, and how you can control them.",
    crumb: "Cookie Policy",
    noindex: true,
  },
  "/account/delete": {
    title: "Delete Your Account | Teevexa Trace",
    description: "Instructions for deleting your Teevexa Trace or Teevexa Field account and associated data.",
    crumb: "Delete Account",
    noindex: true,
  },
};

/** Section labels for breadcrumbs of nested routes. */
const SECTIONS: Record<string, { name: string; path: string }> = {
  services: { name: "Services", path: "/services" },
  insights: { name: "Insights", path: "/insights" },
  careers: { name: "Careers", path: "/careers" },
};

export function breadcrumbItems(path: string, leaf?: string): { name: string; path: string }[] {
  if (path === "/") return [];
  const parts = path.split("/").filter(Boolean);
  const items = [{ name: "Home", path: "/" }];
  if (parts.length > 1 && SECTIONS[parts[0]]) items.push(SECTIONS[parts[0]]);
  items.push({ name: leaf || PAGES[path]?.crumb || parts[parts.length - 1], path });
  return items;
}

export const INDEXABLE_PATHS = Object.entries(PAGES)
  .filter(([, m]) => !m.noindex)
  .map(([path]) => path);
