import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import SEO from "@/components/SEO";
import traceSignup from "@/assets/screenshots/trace-signup.jpg";
import fieldSignin from "@/assets/screenshots/field-signin.jpg";
import { commercialProducts } from "@/content/products";
import {
  Globe, Smartphone, Building2, BrainCircuit,
  Shield, Layers,
  ArrowRight, ChevronDown, CheckCircle2,
  QrCode,
  Code2, Workflow, Users, Sparkles,
  MessageSquare, ShieldAlert, Radio, Truck,
} from "lucide-react";

const services = [
  { icon: Code2,        title: "Custom Software Development",   bullets: ["Bespoke business platforms & portals", "Built around how you operate", "Maintainable, not throwaway"],     path: "/services/custom-software-development" },
  { icon: BrainCircuit, title: "Artificial Intelligence Solutions", bullets: ["AI agents & intelligent assistants", "Open-source models - no per-query fees", "On-premise or cloud deployment"], path: "/services/ai-agents" },
  { icon: Workflow,     title: "Business Process Automation",   bullets: ["Workflow & approval automation", "System-to-system integrations", "Automated reporting"],                 path: "/services/business-process-automation" },
  { icon: Globe,        title: "Web Development",       bullets: ["Custom CMS & portals", "API integrations", "SEO-first architecture"],                                               path: "/services/web-development" },
  { icon: Smartphone,   title: "Mobile Application Development", bullets: ["Cross-platform (iOS & Android)", "Offline-first capabilities", "Push notifications"],                       path: "/services/mobile-development" },
  { icon: Building2,    title: "Enterprise & Institutional Solutions", bullets: ["ERP & CRM platforms", "Institutional portals", "Real-time data pipelines"],                          path: "/services/enterprise-software" },
];

// The rest of the Teevexa lineup, beyond the Trace/Field pair above.
// Every product gets a name, a face and a link here, none of them left
// as a vague "and more" footnote.
const teeFlow = commercialProducts.find((p) => p.slug === "teeflow")!;
const teeFleet = commercialProducts.find((p) => p.slug === "teefleet")!;
const statusTint = (status: typeof teeFlow.status) =>
  status === "live" ? "bg-success/15 text-success" : "bg-warning/15 text-warning";

const moreProducts = [
  { icon: MessageSquare, name: "TeeDesk", path: "/teedesk", badge: "Open source", tint: "bg-success/15 text-success" },
  { icon: ShieldAlert, name: "CyberGuard AI", path: "/cyberguard-ai", badge: "Open source", tint: "bg-success/15 text-success" },
  { icon: Radio, name: "IoT Custodian", path: "/iot-custodian", badge: "Open source", tint: "bg-success/15 text-success" },
  { icon: Workflow, name: "TeeFlow", path: "/products/teeflow", badge: teeFlow.statusLabel, tint: statusTint(teeFlow.status) },
  { icon: Truck, name: "TeeFleet", path: "/products/teefleet", badge: teeFleet.statusLabel, tint: statusTint(teeFleet.status) },
];

const whyUs = [
  { icon: Code2,     title: "Engineering Excellence", desc: "We apply sound engineering principles, modern development practices and rigorous quality standards to deliver dependable, maintainable technology solutions." },
  { icon: Users,     title: "Client-Centred Solutions", desc: "We understand each client's objectives, challenges and operational requirements before designing solutions that address their actual needs." },
  { icon: Layers,    title: "Scalable Technology",    desc: "We develop systems designed to accommodate growing users, increasing workloads, expanding operations and evolving organisational needs." },
  { icon: Shield,    title: "Security & Reliability", desc: "We prioritise secure architecture, data protection, access controls, system reliability and responsible technology implementation." },
  { icon: Sparkles,  title: "Innovation & Intelligence", desc: "We leverage modern technologies, artificial intelligence and intelligent automation where they provide meaningful value and improve outcomes." },
  { icon: Workflow,  title: "End-to-End Delivery",    desc: "From consultation and requirements analysis to design, development, deployment, integration and ongoing support, we help clients throughout the technology lifecycle." },
];

const Index = () => (
  <>
    <SEO route="/" />

    {/* ── Hero ── */}
    <section className="relative min-h-screen flex flex-col items-center justify-center gradient-hero overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 border border-primary/20 rounded-full px-4 py-1.5 mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Teevexa | Tech Evolution for Exceptional Applications</span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.05] tracking-tight">
          Engineering Technology That{" "}
          <span className="gradient-text">Moves Organisations Forward</span>
        </h1>

        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          We design, develop and deliver custom software, AI solutions and automation systems that help businesses, organisations and government institutions work smarter, operate efficiently and deliver more.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="text-base font-semibold h-14 px-10 rounded-lg" asChild>
            <Link to="/start-project">Get a Quote <ArrowRight className="ml-2" size={18} /></Link>
          </Button>
          <Button variant="outline" size="lg" className="text-base font-semibold h-14 px-10 rounded-lg border-2 border-border/60 hover:border-primary/60 hover:bg-primary/5" asChild>
            <Link to="/products">Explore Our Products</Link>
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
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

    {/* ── Services ── */}
    <section className="py-10">
      <div className="container mx-auto">
        <SectionHeading
          label="What We Build"
          title="End-to-End Digital Solutions"
          description="From product conception to global deployment - we engineer technology that solves real business problems."
        />
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/60 rounded-lg overflow-hidden border border-border/60">
          {services.map((s, i) => (
            <Link
              key={s.title}
              to={s.path}
              className="group bg-background p-7 hover:bg-primary/[0.03] transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <s.icon className="text-primary" size={22} />
                <span className="font-display text-xs text-muted-foreground/60 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="font-display font-bold text-lg mb-3">{s.title}</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground mb-5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <span className="inline-flex items-center text-sm font-semibold text-primary group-hover:gap-2 gap-1 transition-all">
                Explore Service<span className="sr-only">: {s.title}</span> <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button variant="outline" className="font-semibold border-2 border-border/60 hover:border-primary/60 hover:bg-primary/5 px-8 h-11" asChild>
            <Link to="/services">View All Services <ArrowRight className="ml-2" size={16} /></Link>
          </Button>
        </div>
      </div>
    </section>

    {/* ── Our Products (flagship pair only; everything else lives on /products) ── */}
    <section className="section-card py-10">
      <div className="container mx-auto">
        <SectionHeading
          label="Our Products"
          title="We build our own products too"
          description="Teevexa Trace and Teevexa Field are both mobile apps, live on Google Play, that work together as one traceability system: Trace for real-time monitoring and verification, Field for agents capturing events on the ground. Beyond client work, these are real products we design, ship and run ourselves."
        />
        <div className="mt-8 max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="bg-card border border-border shadow-sm rounded-lg p-7 flex flex-col gap-5">
            <img
              src={traceSignup}
              alt="Teevexa Trace app sign-up screen, showing blockchain-verified supply chain branding"
              className="w-full max-w-[180px] mx-auto rounded-lg border border-border shadow-sm"
              width={777}
              height={1600}
            />
            <div>
              <div className="flex items-center gap-2 mb-2">
                <QrCode className="text-primary" size={18} />
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/15 text-[#065e69] dark:text-primary">Live on Google Play</span>
              </div>
              <h3 className="font-display font-bold text-xl mb-1.5">Teevexa Trace</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The monitoring app: QR verification, a tamper-evident audit trail with blockchain anchoring,
                and EUDR &amp; export compliance reports.
              </p>
            </div>
            <Button asChild className="mt-auto"><Link to="/teevexa-trace">Explore Teevexa Trace <ArrowRight className="ml-2" size={16} /></Link></Button>
          </div>
          <div className="bg-card border border-border shadow-sm rounded-lg p-7 flex flex-col gap-5">
            <img
              src={fieldSignin}
              alt="Teevexa Field app sign-in screen for field agents, showing GPS-verified, blockchain-anchored branding"
              className="w-full max-w-[180px] mx-auto rounded-lg border border-border shadow-sm"
              width={772}
              height={1600}
            />
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Smartphone className="text-primary" size={18} />
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent/15 text-warning dark:text-accent">Live on Google Play</span>
              </div>
              <h3 className="font-display font-bold text-xl mb-1.5">Teevexa Field</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The mobile companion: offline-first event logging, QR scanning, GPS tagging and
                photo evidence for field agents, included with Teevexa Trace.
              </p>
            </div>
            <Button asChild className="mt-auto"><Link to="/teevexa-field">Explore Teevexa Field <ArrowRight className="ml-2" size={16} /></Link></Button>
          </div>
        </div>
        <div className="mt-8 max-w-3xl mx-auto text-center">
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            And the rest of the lineup: open source, free to self-host, or still taking shape.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {moreProducts.map((p) => (
              <Link
                key={p.name}
                to={p.path}
                className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-card pl-2 pr-4 py-2 hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${p.tint}`}>
                  <p.icon size={14} />
                </span>
                <span className="text-sm font-semibold">{p.name}</span>
                <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground/70">{p.badge}</span>
                <ArrowRight size={13} className="text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
          <Link to="/products" className="inline-flex items-center text-sm font-semibold text-primary gap-1 mt-8 hover:gap-2 transition-all">
            See full details on every product <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>

    {/* ── Why Teevexa ── */}
    <section className="py-10">
      <div className="container mx-auto">
        <SectionHeading
          label="Why Teevexa"
          title="Built Different, Built to Last"
          description="We don't copy-paste template solutions. We engineer from first principles for real infrastructure constraints - whether your users are in Nairobi, Toronto, or Amsterdam."
        />
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((w) => (
            <div key={w.title} className="rounded-lg border border-border p-6 group hover:border-primary/40 hover:shadow-md transition-all duration-300">
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <w.icon className="text-primary" size={22} />
              </div>
              <h3 className="font-display font-bold mb-2">{w.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Final CTA ── */}
    <section className="section-card py-10">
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
          <Button size="lg" className="font-semibold px-10 h-14 text-base rounded-lg" asChild>
            <Link to="/start-project">Get a Quote <ArrowRight className="ml-2" size={18} /></Link>
          </Button>
          <Button variant="outline" size="lg" className="font-semibold px-10 h-14 text-base rounded-lg border-2 border-border/60 hover:border-primary/60 hover:bg-primary/5" asChild>
            <Link to="/contact">Talk to Us First</Link>
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default Index;
