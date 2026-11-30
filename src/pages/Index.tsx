import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import SEO from "@/components/SEO";
import {
  Globe, Smartphone, ShoppingCart, Building2, Palette, BrainCircuit, Code2,
  ShieldCheck, Layers, MapPin, Wheat, Ship, Heart, Store,
  ArrowRight, ChevronDown, CheckCircle2, TrendingUp,
  MessageSquare, QrCode, Landmark, HeartPulse, Rocket, ShieldAlert, Users, Lightbulb,
} from "lucide-react";

const stats = [
  { value: "2026", label: "Founded" },
  { value: "4", label: "Products Built" },
  { value: "2", label: "Apps Live on Google Play" },
  { value: "24h", label: "Quote Turnaround" },
];

const services = [
  { icon: Code2,        title: "Custom Software Development", desc: "Bespoke applications, enterprise systems, business platforms, management systems and portals built around your operational requirements.", path: "/services/custom-software-development" },
  { icon: BrainCircuit, title: "Artificial Intelligence Solutions", desc: "AI-powered applications, intelligent assistants, AI agents, machine learning and knowledge-based systems.", path: "/services/ai-agents" },
  { icon: Layers,       title: "Business Process Automation", desc: "Automate repetitive processes, workflows, approvals, reporting and system integrations to improve efficiency.", path: "/services/business-process-automation" },
  { icon: Globe,        title: "Web Development", desc: "Corporate websites, web applications, content management systems, customer portals and digital platforms.", path: "/services/web-development" },
  { icon: Smartphone,   title: "Mobile Application Development", desc: "Android, iOS and cross-platform applications, including offline-first experiences integrated with backend services.", path: "/services/mobile-development" },
  { icon: ShoppingCart, title: "E-Commerce & Digital Platforms", desc: "Online marketplaces, commerce systems, payment integrations and transaction management solutions.", path: "/services/e-commerce-systems" },
  { icon: Building2,    title: "Enterprise & Institutional Solutions", desc: "ERP, CRM, management information systems, institutional portals and integrated workflow platforms.", path: "/services/enterprise-software" },
  { icon: Palette,      title: "UI/UX & Product Design", desc: "User research, product discovery, interface design, prototyping, design systems and experience optimisation.", path: "/services/ui-ux-design" },
];

const products = [
  {
    icon: QrCode,
    title: "Teevexa Trace",
    type: "Live on Google Play",
    openSource: false,
    typeColor: "bg-primary/15 text-[#065e69] dark:text-primary",
    tagline: "Supply chain traceability for producers that need to prove origin, quality, and compliance to global buyers.",
    bullets: [
      "Farm-to-export QR verification",
      "Tamper-evident audit trail with blockchain anchoring",
      "EUDR & export compliance reports",
    ],
    path: "/teevexa-trace",
    cta: "Explore Teevexa Trace",
    external: false,
  },
  {
    icon: Smartphone,
    title: "Teevexa Field",
    type: "Live on Google Play",
    openSource: false,
    typeColor: "bg-accent/15 text-amber-900 dark:text-accent",
    tagline: "The offline-first mobile companion for supply chain field agents - works anywhere.",
    bullets: [
      "No internet needed to log events",
      "QR scanning, GPS tagging & photo evidence",
      "Included with Teevexa Trace",
    ],
    path: "/teevexa-field",
    cta: "Explore Teevexa Field",
    external: false,
  },
  {
    icon: MessageSquare,
    title: "TeeDesk",
    type: "Open source",
    openSource: true,
    typeColor: "bg-green-500/15 text-green-800 dark:text-green-400",
    tagline: "AI-powered customer support platform: chat widget, admin dashboard, knowledge base, ticket triage and WhatsApp.",
    bullets: [
      "Local LLMs via Ollama, RAG knowledge base",
      "Sentiment analysis & human handoff",
      "Free to use and contribute to on GitHub",
    ],
    path: "/teedesk",
    cta: "Explore TeeDesk",
    external: false,
  },
  {
    icon: ShieldAlert,
    title: "CyberGuard AI",
    type: "Open source",
    openSource: true,
    typeColor: "bg-green-500/15 text-green-800 dark:text-green-400",
    tagline: "AI-enhanced threat detection for teams too small for an enterprise SIEM.",
    bullets: [
      "Anomaly scoring with a real trained ML model",
      "Slack, email & webhook alerts",
      "Local AI assistant - no third-party API spend",
    ],
    path: "/cyberguard-ai",
    cta: "Explore CyberGuard AI",
    external: false,
  },
];

const industries = [
  { icon: Wheat,      title: "Agriculture & Agri-Tech" },
  { icon: Ship,       title: "Export & Trade" },
  { icon: MapPin,     title: "Logistics & Supply Chain" },
  { icon: Heart,      title: "NGOs & Non-Profit" },
  { icon: Store,      title: "Retail & E-Commerce" },
  { icon: Building2,  title: "Manufacturing" },
  { icon: TrendingUp, title: "Finance & Fintech" },
  { icon: Globe,      title: "Education & EdTech" },
  { icon: Landmark,   title: "Government & Public Sector" },
  { icon: HeartPulse, title: "Healthcare" },
];

const whyUs = [
  { icon: Code2,        title: "Engineering Excellence", desc: "We apply sound engineering principles, modern development practices and rigorous quality standards to deliver dependable, maintainable technology solutions." },
  { icon: Users,        title: "Client-Centred Solutions", desc: "We understand each client's objectives, challenges and operational requirements before designing solutions that address their actual needs." },
  { icon: Layers,       title: "Scalable Technology", desc: "We develop systems designed to accommodate growing users, increasing workloads, expanding operations and evolving organisational needs." },
  { icon: ShieldCheck,  title: "Security & Reliability", desc: "We prioritise secure architecture, data protection, access controls, system reliability and responsible technology implementation." },
  { icon: Lightbulb,    title: "Innovation & Intelligence", desc: "We leverage modern technologies, artificial intelligence and intelligent automation where they provide meaningful value and improve outcomes." },
  { icon: Rocket,       title: "End-to-End Delivery", desc: "From consultation and requirements analysis to design, development, deployment, integration and ongoing support, we help clients throughout the technology lifecycle." },
];

const Index = () => (
  <>
    <SEO route="/" />

    {/* ── Hero ── */}
    <section className="relative min-h-screen flex flex-col items-center justify-center gradient-hero network-bg overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/8 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/3 right-1/4 w-[28rem] h-[28rem] rounded-full bg-accent/8 blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full bg-primary/4 blur-3xl" />
      </div>

      <div className="container mx-auto text-center relative z-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">TEEVEXA | TECH EVOLUTION FOR EXCEPTIONAL APPLICATIONS</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.05] tracking-tight max-w-5xl mx-auto">
          Engineering Technology That{" "}
          <span className="gradient-text">Moves Organisations Forward.</span>
        </h1>

        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          We design, develop and deliver custom software, AI solutions and automation systems that help businesses, organisations and government institutions work smarter, operate efficiently and deliver more.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="glow-primary text-base font-semibold h-14 px-10 rounded-xl" asChild>
            <Link to="/start-project">Get a Quote <ArrowRight className="ml-2" size={18} /></Link>
          </Button>
          <Button variant="outline" size="lg" className="text-base font-semibold h-14 px-10 rounded-xl border-2 border-border/60 hover:border-primary/60 hover:bg-primary/5" asChild>
            <Link to="/portfolio">Explore Our Work</Link>
          </Button>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-primary" /> No account needed</span>
          <span className="w-px h-3 bg-border hidden sm:block" />
          <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-primary" /> Quote within 24 hours</span>
          <span className="w-px h-3 bg-border hidden sm:block" />
          <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-primary" /> Tailored quote</span>
        </div>
      </div>

      <button
        onClick={() => window.scrollBy({ top: window.innerHeight, behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-float"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </button>
    </section>

    {/* ── Stats bar ── */}
    <section className="section-teal py-16">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-3xl mx-auto text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl lg:text-5xl font-display font-bold gradient-text">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Prototype to Production ── */}
    <section className="py-24">
      <div className="container mx-auto">
        <div className="glass rounded-3xl p-8 md:p-12 border-2 border-primary/30 grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary mb-3"><Rocket size={14} /> Prototype to production</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight mb-4">Existing software, ready for what&apos;s next.</h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              We audit, improve, secure, integrate, deploy and maintain existing applications—whatever tools or technologies were used to build them.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
              {["Application and architecture review", "Payments and integrations for your requirements", "Deployment, operational readiness and ongoing support"].map((b) => (
                <li key={b} className="flex items-center gap-2"><CheckCircle2 size={14} className="text-primary shrink-0" />{b}</li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="glow-primary" asChild><Link to="/start-project?type=prototype">Price my prototype <ArrowRight className="ml-2" size={16} /></Link></Button>
              <Button variant="outline" asChild><Link to="/prototype-to-production">How it works</Link></Button>
            </div>
          </div>
          <div className="md:col-span-2 text-center md:text-right">
            <p className="font-display font-bold text-4xl gradient-text">Tailored quote</p>
            <p className="text-sm text-muted-foreground mt-2">Tailored to your prototype and delivered by email within 24 hours.</p>
          </div>
        </div>
      </div>
    </section>

    {/* ── Services ── */}
    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading
          label="What We Build"
          title="Technology Solutions for Real-World Needs"
          description="Software, intelligent applications and automation shaped around how businesses, organisations and institutions work."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link
              key={s.title}
              to={s.path}
              className="glass rounded-2xl p-7 group hover:border-primary/50 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <s.icon className="text-primary group-hover:scale-110 transition-transform" size={24} />
              </div>
              <h3 className="font-display font-bold text-lg mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{s.desc}</p>
              <span className="inline-flex items-center text-sm font-semibold text-primary group-hover:gap-2 gap-1 transition-all">
                Explore Service<span className="sr-only">: {s.title}</span> <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="outline" className="font-semibold border-2 border-border/60 hover:border-primary/60 hover:bg-primary/5 px-8 h-11" asChild>
            <Link to="/services">View All Services <ArrowRight className="ml-2" size={16} /></Link>
          </Button>
        </div>
      </div>
    </section>

    {/* ── Our Products ── */}
    <section className="section-card py-24">
      <div className="container mx-auto">
        <SectionHeading
          label="Products & Open Source"
          title="Products and Open-Source Projects"
          description="Teevexa-owned products and open-source projects are presented separately from commissioned client work."
        />
        <div className="mt-14 max-w-5xl mx-auto space-y-12">
          {[
            { title: "Teevexa-Owned Products", items: products.filter((p) => !p.openSource) },
            { title: "Open-Source Projects", items: products.filter((p) => p.openSource) },
          ].map((group) => (
            <div key={group.title}>
              <h3 className="font-display font-bold text-xl mb-5">{group.title}</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {group.items.map((p) => {
            const inner = (
              <>
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <p.icon className="text-primary group-hover:scale-110 transition-transform" size={24} />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${p.typeColor}`}>{p.type}</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-1.5">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.tagline}</p>
                </div>
                <ul className="space-y-2 flex-1">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center text-sm font-semibold text-primary gap-1 group-hover:gap-2 transition-all pt-1 border-t border-border/30">
                  {p.cta} <ArrowRight size={14} />
                </span>
              </>
            );
            const cls = "glass rounded-2xl p-8 group hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-5";
            return p.external ? (
              <a key={p.title} href={p.path} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
            ) : (
              <Link key={p.title} to={p.path} className={cls}>{inner}</Link>
            );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Why Teevexa ── */}
    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading
          label="Why Teevexa"
          title="Built on Sound Engineering Principles"
          description="We focus on your objectives, operational realities and long-term needs to deliver technology that is dependable and fit for purpose."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((w) => (
            <div key={w.title} className="rounded-2xl border border-border p-6 group hover:border-primary/40 hover:shadow-md transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <w.icon className="text-primary" size={22} />
              </div>
              <h3 className="font-display font-bold mb-2">{w.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Industries ── */}
    <section className="section-teal py-24">
      <div className="container mx-auto">
        <SectionHeading
          label="Industries"
          title="Organisations Across Sectors"
          description="We adapt our approach to the needs of businesses, organisations and public institutions across a range of industries."
        />
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-5 gap-4">
          {industries.map((ind) => (
            <div
              key={ind.title}
              className="glass rounded-2xl p-5 text-center group hover:border-primary/40 hover:-translate-y-1 hover:shadow-sm transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2.5 group-hover:bg-primary/20 transition-colors">
                <ind.icon className="text-primary" size={22} />
              </div>
              <p className="font-display font-semibold text-xs leading-snug">{ind.title}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Have a different requirement? <Link to="/contact" className="text-primary hover:underline font-medium">Talk with our team</Link> about your organisation&apos;s needs.
        </p>
      </div>
    </section>

    {/* ── Final CTA ── */}
    <section className="section-card py-24">
      <div className="container mx-auto text-center">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary block mb-4">Ready to Build?</span>
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
          Turn Your Vision Into{" "}
          <span className="gradient-text">Reality</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Describe your idea and get a tailored quote by email within 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="glow-primary font-semibold px-10 h-14 text-base rounded-xl" asChild>
            <Link to="/start-project">Get a Quote <ArrowRight className="ml-2" size={18} /></Link>
          </Button>
          <Button variant="outline" size="lg" className="font-semibold px-10 h-14 text-base rounded-xl border-2 border-border/60 hover:border-primary/60 hover:bg-primary/5" asChild>
            <Link to="/contact">Talk to Us First</Link>
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-primary" /> No account needed</span>
          <span className="w-px h-3 bg-border hidden sm:block" />
          <span className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-primary" /> Quote within 24 hours</span>
          <span className="w-px h-3 bg-border hidden sm:block" />
          <span className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-primary" /> Tailored quote</span>
        </div>
      </div>
    </section>
  </>
);

export default Index;
