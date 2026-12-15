import { Link } from "react-router-dom";
import { ArrowRight, Github, MessageSquare, QrCode, Radio, ShieldAlert, ShoppingCart, Smartphone } from "lucide-react";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CYBERGUARD_REPO, FIELD_PLAY_URL, IOT_CUSTODIAN_REPO, TEEDESK_REPO, TRACE_PLAY_URL } from "@/lib/links";
import { commercialProducts } from "@/content/products";

const TEEFLOW_SIGNUP_LINK = "https://teeflow.teevexa.com/signup";

interface LiveProduct {
  icon: typeof QrCode;
  name: string;
  badge: string;
  desc: string;
  tags: string[];
  page: string;
  action?: { label: string; href: string; external?: boolean };
}

const liveProducts: LiveProduct[] = [
  {
    icon: QrCode,
    name: "Teevexa Trace",
    badge: "Live on Google Play",
    desc: "Supply chain traceability for producers, exporters and buyers: batch tracking, QR verification, certificates and compliance reports.",
    tags: ["Supply chain", "QR verification", "Blockchain anchoring"],
    page: "/teevexa-trace",
    action: { label: "Get it on Google Play", href: TRACE_PLAY_URL },
  },
  {
    icon: Smartphone,
    name: "Teevexa Field",
    badge: "Live on Google Play",
    desc: "The offline-first companion for field agents: log events, scan QR codes, and capture GPS and photo evidence with no internet connection.",
    tags: ["Offline-first", "GPS & photos", "Sync"],
    page: "/teevexa-field",
    action: { label: "Get it on Google Play", href: FIELD_PLAY_URL },
  },
  {
    icon: ShoppingCart,
    name: "TeeFlow",
    badge: "Live",
    desc: "Customers, sales, stock and money: one connected system, not three disconnected tools, for retail, wholesale and distribution businesses.",
    tags: ["CRM", "POS & Sales", "Inventory", "Finance"],
    page: "/products/teeflow",
    action: { label: "Start your free trial", href: TEEFLOW_SIGNUP_LINK, external: false },
  },
];

const inDevelopmentProducts = commercialProducts.filter((p) => p.status === "in-development");

const openSourceProducts: LiveProduct[] = [
  {
    icon: MessageSquare,
    name: "TeeDesk",
    desc: "AI-assisted customer support platform with a chat widget, admin dashboard, knowledge base, ticket triage, sentiment analysis and WhatsApp integration.",
    tags: ["Python", "RAG", "Ollama", "WhatsApp", "MIT"],
    page: "/teedesk",
    action: { label: "View on GitHub", href: TEEDESK_REPO },
  },
  {
    icon: ShieldAlert,
    name: "CyberGuard AI",
    desc: "AI-enhanced threat detection for teams too small for an enterprise SIEM: ML anomaly scoring, Slack/email/webhook alerts and a local AI triage assistant.",
    tags: ["Python", "Machine learning", "Security", "Apache 2.0"],
    page: "/cyberguard-ai",
    action: { label: "View on GitHub", href: CYBERGUARD_REPO },
  },
  {
    icon: Radio,
    name: "IoT Custodian",
    desc: "Real-time device monitoring, anomaly detection and incident response for connected device fleets: statistical and isolation-forest scoring, incident management, CVE intelligence.",
    tags: ["React", "Supabase", "Edge Functions", "MIT"],
    page: "/iot-custodian",
    action: { label: "View on GitHub", href: IOT_CUSTODIAN_REPO },
  },
];

const Products = () => (
  <>
    <SEO route="/products" />

    <section className="relative py-28 gradient-hero">
      <div className="container mx-auto text-center animate-fade-in">
        <SectionHeading
          as="h1"
          label="Our Products"
          title="What We Build, Ourselves"
          description="Beyond client work, we design, ship and run our own products: some live today, some open source, some still taking shape."
        />
      </div>
    </section>

    {/* Live products */}
    <section className="py-10">
      <div className="container mx-auto">
        <h2 className="font-display font-bold text-2xl mb-2">Live Products</h2>
        <p className="text-muted-foreground text-sm mb-8">Real products, real users, available today.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveProducts.map((p) => (
            <div key={p.name} className="bg-card border border-border shadow-sm rounded-lg p-7 flex flex-col gap-4 hover:border-primary/40 hover:shadow-md transition-all duration-300">
              <div className="flex items-start justify-between gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"><p.icon className="text-primary" size={24} /></div>
                <Badge variant="outline">{p.badge}</Badge>
              </div>
              <h3 className="font-display font-bold text-xl">{p.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{t}</span>)}</div>
              <div className="flex flex-wrap gap-3 pt-3 border-t border-border/30">
                {p.action && (
                  <Button size="sm" asChild>
                    {p.action.external === false ? (
                      <a href={p.action.href}>{p.action.label}</a>
                    ) : (
                      <a href={p.action.href} target="_blank" rel="noopener noreferrer">{p.action.label}</a>
                    )}
                  </Button>
                )}
                <Button size="sm" variant="outline" asChild><Link to={p.page}>Learn more<span className="sr-only"> about {p.name}</span> <ArrowRight className="ml-2" size={14} /></Link></Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Open source */}
    <section className="section-card py-10">
      <div className="container mx-auto">
        <h2 className="font-display font-bold text-2xl mb-2">Open Source</h2>
        <p className="text-muted-foreground text-sm mb-8">Free to use, self-host and contribute to. Technology should move everyone forward.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {openSourceProducts.map((p) => (
            <div key={p.name} className="bg-card border border-border shadow-sm rounded-lg p-7 flex flex-col gap-4 hover:border-primary/40 hover:shadow-md transition-all duration-300">
              <div className="flex items-start justify-between gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"><p.icon className="text-primary" size={24} /></div>
                <Badge variant="outline">Open source</Badge>
              </div>
              <h3 className="font-display font-bold text-xl">{p.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{t}</span>)}</div>
              <div className="flex flex-wrap gap-3 pt-3 border-t border-border/30">
                <Button size="sm" asChild>
                  <a href={p.action.href} target="_blank" rel="noopener noreferrer"><Github className="mr-2" size={14} /> {p.action.label}</a>
                </Button>
                <Button size="sm" variant="outline" asChild><Link to={p.page}>Learn more<span className="sr-only"> about {p.name}</span> <ArrowRight className="ml-2" size={14} /></Link></Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* In development: deliberately narrow and centred, not stretched. A short,
        hand-picked lineup reads as focused, not sparse. */}
    <section className="py-10">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-2xl mb-2">In Development</h2>
          <p className="text-muted-foreground text-sm">Built deliberately, one at a time. Not yet available, but open to early interest.</p>
        </div>
        <div className="max-w-sm mx-auto grid gap-6">
          {inDevelopmentProducts.map((p, i) => (
            <Link
              key={p.slug}
              to={`/products/${p.slug}`}
              className="group relative bg-card border border-border shadow-sm rounded-lg p-6 flex flex-col gap-3 hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="absolute top-5 right-5 font-display text-4xl font-bold text-muted-foreground/10 group-hover:text-primary/10 transition-colors">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Badge variant="outline" className="w-fit text-[10px]">{p.statusLabel}</Badge>
              <h3 className="font-display font-bold text-xl">{p.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{p.tagline}</p>
              <span className="inline-flex items-center text-sm font-semibold text-primary gap-1 group-hover:gap-2 transition-all">Learn more <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="section-card py-10">
      <div className="container mx-auto text-center">
        <h2 className="font-display font-bold text-2xl mb-2">Want something like this built for you?</h2>
        <p className="text-muted-foreground text-sm mb-6">Tell us about your project and get a tailored quote by email within 24 hours.</p>
        <Button asChild size="lg"><Link to="/start-project">Get a Quote <ArrowRight className="ml-2" size={16} /></Link></Button>
      </div>
    </section>
  </>
);

export default Products;
