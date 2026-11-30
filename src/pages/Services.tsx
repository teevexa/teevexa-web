import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import SEO from "@/components/SEO";
import {
  Globe, Smartphone, ShoppingCart, Building2, Palette, BrainCircuit,
  ArrowRight, CheckCircle2, Search, Lightbulb, PenTool, Code2,
  Rocket, HeadphonesIcon, BarChart2, Shield, Cpu, Cloud,
  Wheat, Ship, MapPin, Heart, Store, TrendingUp, GraduationCap, Factory,
  Landmark, HeartPulse,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    desc: "Bespoke software applications, enterprise systems, business platforms and portals built around how your organisation actually operates.",
    highlights: ["Custom business platforms & portals", "Management & information systems", "Legacy system modernisation", "Built to be maintained, not just launched"],
    path: "/services/custom-software-development",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence Solutions",
    desc: "AI-powered applications, intelligent agents and machine learning solutions that automate real operational work.",
    highlights: ["AI agents & intelligent assistants", "Document processing & data extraction", "On-premise or cloud deployment", "No ongoing AI API costs with open-source models"],
    path: "/services/ai-agents",
  },
  {
    icon: BarChart2,
    title: "Business Process Automation",
    desc: "Automate repetitive workflows, approvals, reporting and system integrations to improve efficiency across your operations.",
    highlights: ["Approval & workflow automation", "Automated reporting & dashboards", "System-to-system integrations", "Audit trails for automated actions"],
    path: "/services/business-process-automation",
  },
  {
    icon: Globe,
    title: "Web Development",
    desc: "Custom, high-performance web applications built for scale — from corporate websites to complex SaaS platforms.",
    highlights: ["Responsive & progressive web apps", "Custom CMS & headless", "API-first architecture", "SEO & Core Web Vitals"],
    path: "/services/web-development",
  },
  {
    icon: Smartphone,
    title: "Mobile Application Development",
    desc: "Cross-platform mobile apps that deliver native performance with offline-first capabilities for low-connectivity environments.",
    highlights: ["iOS & Android native performance", "Cross-platform single codebase", "Offline-first & real-time sync", "Push notifications & analytics"],
    path: "/services/mobile-development",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce & Digital Platforms",
    desc: "Online stores, marketplaces and digital commerce platforms with local payment integration and multi-vendor support.",
    highlights: ["Stripe, PayPal, Pesapal, M-Pesa & more", "Multi-vendor & B2B", "Inventory & logistics", "Real-time analytics"],
    path: "/services/e-commerce-systems",
  },
  {
    icon: Building2,
    title: "Enterprise & Institutional Solutions",
    desc: "Custom ERP, CRM and institutional systems engineered for the complexity of large organisations and public institutions.",
    highlights: ["ERP & CRM development", "Institutional portals & workflow systems", "Data pipelines & BI", "Multi-tenancy & RBAC"],
    path: "/services/enterprise-software",
  },
  {
    icon: Palette,
    title: "UI/UX & Product Design",
    desc: "Research-driven, user-centered design that works across devices, languages, and digital literacy levels.",
    highlights: ["User research & testing", "Design systems & brand guidelines", "Interactive prototyping", "Accessibility (WCAG 2.2 AA)"],
    path: "/services/ui-ux-design",
  },
  {
    icon: Rocket,
    title: "Application Audit & Production Readiness",
    desc: "Already have an application, AI-built or otherwise, that needs to go live? We audit, harden and deploy it, regardless of how it was originally built.",
    highlights: ["Code & security audit", "Payments: Stripe, PayPal, Pesapal, M-Pesa & more", "Production deployment, CI/CD & monitoring", "30 days of post-launch support"],
    path: "/prototype-to-production",
  },
];

const process = [
  { icon: Search,          step: "01", title: "Discovery",     desc: "Deep-dive into your business, users, and technical constraints. We ask hard questions before writing a line of code." },
  { icon: Lightbulb,       step: "02", title: "Strategy",      desc: "Define the architecture, technology stack, and roadmap. You approve the plan before any work begins." },
  { icon: PenTool,         step: "03", title: "Design",        desc: "UI/UX prototypes in Figma — tested with real users. You see and approve every screen before development." },
  { icon: Code2,           step: "04", title: "Development",   desc: "Agile sprints with bi-weekly demos. Full visibility into progress via your client portal." },
  { icon: Shield,          step: "05", title: "QA & Security", desc: "Automated test suites, manual testing, and a security review before anything reaches production." },
  { icon: Rocket,          step: "06", title: "Launch",        desc: "Staged deployment with monitoring, rollback capability, and a dedicated launch-day support window." },
  { icon: HeadphonesIcon,  step: "07", title: "Support",       desc: "Post-launch SLAs, ongoing retainers, and a dedicated channel in your client portal for requests." },
];


const Services = () => (
  <>
    <SEO route="/services" />
    {/* ── Hero ── */}
    <section className="relative py-32  gradient-hero network-bg overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary block mb-4">Our Services</span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
          What We <span className="gradient-text">Build</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          End-to-end digital solutions tailored to real-world business needs. From MVP to enterprise scale.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" className="glow-primary px-8" asChild>
            <Link to="/start-project">Get a Quote <ArrowRight className="ml-2" size={18} /></Link>
          </Button>
          <Button variant="outline" size="lg" className="px-8" asChild>
            <Link to="/book-consultation">Book a Consultation</Link>
          </Button>
        </div>
      </div>
    </section>

    {/* ── Services Grid ── */}
    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="Services" title="How We Help You Win" description="Each service is delivered by specialists — not generalists — with deep experience in that domain." />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/60 rounded-2xl overflow-hidden border border-border/60">
          {services.map((s, i) => (
            <Link
              key={s.title}
              to={s.path}
              className="group bg-background p-7 flex flex-col hover:bg-primary/[0.03] transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <s.icon className="text-primary" size={22} />
                <span className="font-display text-xs text-muted-foreground/60 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="font-display font-bold text-lg mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{s.desc}</p>
              <ul className="space-y-1.5 mb-6">
                {s.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle2 size={13} className="text-primary flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
              <span className="inline-flex items-center text-sm font-semibold text-primary group-hover:gap-2 gap-1 transition-all mt-auto">
                See Full Details<span className="sr-only"> about {s.title}</span> <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* ── Process ── */}
    <section className="section-card py-24">
      <div className="container mx-auto">
        <SectionHeading label="How We Work" title="Our 7-Step Delivery Process" description="A structured, transparent process that eliminates surprises and maximises quality." />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {process.slice(0, 6).map((p) => (
            <div key={p.step} className="rounded-2xl border border-border p-6 group hover:border-primary/40 hover:shadow-md transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[11px] font-bold text-primary">{p.step}</span>
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <p.icon className="text-primary" size={18} />
                </div>
              </div>
              <h3 className="font-display font-bold mb-2">{p.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
          {/* Step 7 — Support — spans full width on its row */}
          <div className="rounded-2xl border border-border p-6 group hover:border-primary/40 hover:shadow-md transition-all duration-300 sm:col-span-2 lg:col-span-3 xl:col-span-1 xl:col-start-4">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] font-bold text-primary">07</span>
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <HeadphonesIcon className="text-primary" size={18} />
              </div>
            </div>
            <h3 className="font-display font-bold mb-2">Support</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{process[6].desc}</p>
          </div>
        </div>
      </div>
    </section>

    {/* ── Industries We Serve ── */}
    <section className="section-teal py-20">
      <div className="container mx-auto">
        <SectionHeading
          label="Industries"
          title="We Build Across Sectors"
          description="Our engineering approach adapts to the domain — from government institutions to agriculture, we bring the same rigour to each."
        />
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
          {[
            { icon: Landmark,     label: "Government & Public Sector" },
            { icon: Heart,        label: "NGOs & Non-Profit" },
            { icon: Wheat,        label: "Agriculture & Agribusiness" },
            { icon: GraduationCap,label: "Education & EdTech" },
            { icon: HeartPulse,   label: "Healthcare" },
            { icon: Factory,      label: "Manufacturing" },
            { icon: TrendingUp,   label: "Finance & Financial Services" },
            { icon: MapPin,       label: "Logistics & Supply Chain" },
            { icon: Store,        label: "Retail & E-Commerce" },
            { icon: Ship,         label: "Export & Trade" },
          ].map((ind) => (
            <span key={ind.label} className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background px-4 py-2 text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors">
              <ind.icon size={15} className="text-primary" />
              {ind.label}
            </span>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don't see yours? <a href="/contact" className="text-primary hover:underline font-medium">Get in touch</a> — we work across all sectors.
        </p>
      </div>
    </section>

    {/* ── Engagement Models ── */}
    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="Engagement" title="How We Can Work Together" description="Choose the engagement model that fits your stage and how you like to work." />
        <div className="mt-14 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            {
              icon: Cpu,
              title: "Project-Based",
              desc: "Clearly defined scope. Ideal for MVPs, feature builds, and well-defined projects. You get a proposal and timeline before any commitment.",
              cta: "Get a Quote",
              link: "/start-project",
              accent: false,
            },
            {
              icon: Cloud,
              title: "Dedicated Team",
              desc: "A full-time embedded team — engineers, designer, PM. Ideal for product companies that want senior talent without hiring overhead.",
              cta: "Book a Call",
              link: "/book-consultation",
              accent: true,
            },
            {
              icon: BarChart2,
              title: "Retainer / Support",
              desc: "Monthly retainer for ongoing feature development, maintenance, and technical advisory. Priority SLA response guaranteed.",
              cta: "Learn More",
              link: "/contact",
              accent: false,
            },
          ].map((model) => (
            <div key={model.title} className={`rounded-2xl p-7 flex flex-col ${model.accent ? "bg-primary text-primary-foreground shadow-lg glow-primary" : "glass hover:border-primary/40 hover:shadow-md transition-all"}`}>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${model.accent ? "bg-white/20" : "bg-primary/10"}`}>
                <model.icon size={22} className={model.accent ? "text-primary-foreground" : "text-primary"} />
              </div>
              <h3 className="font-display font-bold text-lg mb-3">{model.title}</h3>
              <p className={`text-sm leading-relaxed mb-8 flex-1 ${model.accent ? "text-primary-foreground" : "text-muted-foreground"}`}>{model.desc}</p>
              <Button variant={model.accent ? "secondary" : "outline"} asChild className="mt-auto">
                <Link to={model.link}>{model.cta}<span className="sr-only"> ({model.title})</span> <ArrowRight className="ml-2" size={14} /></Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="section-navy py-24">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-display font-bold mb-4">
          Not Sure Where to <span className="gradient-text">Start?</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-10">
          Book a free 20-minute consultation. We'll assess your needs and recommend the right approach - no sales pitch.
        </p>
        <Button size="lg" className="glow-primary px-10" asChild>
          <Link to="/book-consultation">Book Free Consultation <ArrowRight className="ml-2" size={18} /></Link>
        </Button>
      </div>
    </section>
  </>
);

export default Services;
