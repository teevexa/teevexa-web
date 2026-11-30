import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import SEO from "@/components/SEO";
import {
  Globe, Smartphone, ShoppingCart, Building2, Palette, BrainCircuit, Zap,
  ArrowRight, CheckCircle2, Search, Lightbulb, PenTool, Code2,
  Rocket, HeadphonesIcon, BarChart2, Shield, Cpu, Cloud,
  Wheat, Ship, MapPin, Heart, Store, TrendingUp, GraduationCap, Factory,
  Landmark, HeartPulse,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    desc: "Bespoke software applications, enterprise systems, business platforms, management systems and portals tailored to operational requirements.",
    highlights: ["Business applications and platforms", "Management systems and portals", "Designed around your operational needs"],
    path: "/services/custom-software-development",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence Solutions",
    desc: "AI-powered applications, intelligent assistants, AI agents, machine learning and knowledge-based systems.",
    highlights: ["Applications, assistants and AI agents", "Machine learning and knowledge-based systems", "Integrated where they create meaningful value"],
    path: "/services/ai-agents",
  },
  {
    icon: Zap,
    title: "Business Process Automation",
    desc: "Automate repetitive business processes, operational workflows, approvals, reporting and system integrations to improve efficiency.",
    highlights: ["Operational workflows and approvals", "Reporting and repetitive tasks", "Connections between business systems"],
    path: "/services/business-process-automation",
  },
  {
    icon: Globe,
    title: "Web Development",
    desc: "Professional websites, web applications, content management systems, customer portals and complex web-based platforms.",
    highlights: ["Corporate websites and web applications", "Content management systems and portals", "Complex web-based platforms"],
    path: "/services/web-development",
  },
  {
    icon: Smartphone,
    title: "Mobile Application Development",
    desc: "Android and iOS applications, cross-platform mobile solutions, offline-first applications and systems integrated with backend services.",
    highlights: ["Android, iOS and cross-platform apps", "Offline-first functionality", "Backend service integrations"],
    path: "/services/mobile-development",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce & Digital Platforms",
    desc: "Online marketplaces, e-commerce systems, multi-vendor platforms, payment integrations and transaction management solutions.",
    highlights: ["Online marketplaces and commerce systems", "Payment integrations and transactions", "Multi-vendor and inventory workflows"],
    path: "/services/e-commerce-systems",
  },
  {
    icon: Building2,
    title: "Enterprise & Institutional Solutions",
    desc: "ERP systems, CRM platforms, management information systems, institutional portals and integrated enterprise applications.",
    highlights: ["ERP, CRM and management information systems", "Institutional portals and workflows", "Integrated enterprise applications"],
    path: "/services/enterprise-software",
  },
  {
    icon: Palette,
    title: "UI/UX & Product Design",
    desc: "User research, product discovery, interface design, prototyping, design systems and user experience optimisation.",
    highlights: ["User research and product discovery", "Interface design and prototyping", "Design systems and experience optimisation"],
    path: "/services/ui-ux-design",
  },
];

const process = [
  { icon: Search,          step: "01", title: "Discovery",     desc: "Deep-dive into your business, users, and technical constraints. We ask hard questions before writing a line of code." },
  { icon: Lightbulb,       step: "02", title: "Strategy",      desc: "Define the architecture, technology stack, and roadmap. You approve the plan before any work begins." },
  { icon: PenTool,         step: "03", title: "Design",        desc: "UI/UX prototypes in Figma — tested with real users. You see and approve every screen before development." },
  { icon: Code2,           step: "04", title: "Development",   desc: "Agile sprints with bi-weekly demos. Full visibility into progress via your client portal." },
  { icon: Shield,          step: "05", title: "QA & Security", desc: "Quality checks, testing, and issue review as a solution moves toward release." },
  { icon: Rocket,          step: "06", title: "Launch",        desc: "Staged deployment with monitoring, rollback capability, and a dedicated launch-day support window." },
  { icon: HeadphonesIcon,  step: "07", title: "Support",       desc: "Post-launch SLAs, ongoing retainers, and a dedicated channel in your client portal for requests." },
];


const Services = () => (
  <>
    <SEO route="/services" />
    {/* ── Hero ── */}
    <section className="relative py-32  gradient-hero network-bg overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-primary/8 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 left-1/3 w-60 h-60 rounded-full bg-accent/7 blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>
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
        <SectionHeading label="Services" title="Eight Core Service Areas" description="From custom applications and mobile systems to automation and intelligent solutions, we support the full software lifecycle." />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link
              key={s.title}
              to={s.path}
              className="glass rounded-2xl p-7 group hover:border-primary/50 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <s.icon className="text-primary group-hover:scale-110 transition-transform" size={24} />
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
        <div className="mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-5 border border-primary/25 rounded-xl p-6 md:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Specialist engineering service</p>
            <h3 className="font-display font-bold text-xl">Application Audit & Production Delivery</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-2xl">We audit, improve, secure, integrate, deploy and maintain existing applications, regardless of the tools or technologies used to build them.</p>
          </div>
          <Button variant="outline" className="shrink-0" asChild>
            <Link to="/prototype-to-production">Explore this service <ArrowRight className="ml-2" size={16} /></Link>
          </Button>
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
          description="We adapt our approach to the needs of organisations across sectors, without assuming every organisation works the same way."
        />
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-5 gap-4">
          {[
            { icon: Landmark,     label: "Government & Public Sector" },
            { icon: Heart,        label: "NGOs & Non-Profit Organisations" },
            { icon: Wheat,        label: "Agriculture & Agribusiness" },
            { icon: GraduationCap,label: "Education & EdTech" },
            { icon: HeartPulse,   label: "Healthcare" },
            { icon: Factory,      label: "Manufacturing" },
            { icon: TrendingUp,   label: "Finance & Financial Services" },
            { icon: MapPin,       label: "Logistics & Supply Chain" },
            { icon: Store,        label: "Retail & E-Commerce" },
            { icon: Ship,         label: "Export & Trade" },
          ].map((ind) => (
            <div key={ind.label} className="glass rounded-2xl p-5 text-center group hover:border-primary/40 hover:-translate-y-1 hover:shadow-sm transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2.5 group-hover:bg-primary/20 transition-colors">
                <ind.icon className="text-primary" size={20} />
              </div>
              <p className="font-semibold text-xs leading-snug">{ind.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Have a different requirement? <a href="/contact" className="text-primary hover:underline font-medium">Talk with our team</a> about your organisation&apos;s needs.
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
              desc: "Monthly support for feature development, maintenance and technical advisory, with clear response expectations for requests.",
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
