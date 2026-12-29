import { Link } from "react-router-dom";
import { ArrowRight, Fuel, Github, MessageSquare, QrCode, ShoppingCart, Smartphone } from "lucide-react";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FIELD_PLAY_URL, TEEDESK_REPO, TRACE_PLAY_URL } from "@/lib/links";

const TEEFLOW_SIGNUP_LINK = "https://teeflow.teevexa.com/signup";
const TEEFLEET_SIGNUP_LINK = "https://teefleet.teevexa.com/signup";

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
    name: "TeeProof",
    badge: "Live on Google Play",
    desc: "Supply chain traceability for producers, exporters and buyers: batch tracking, QR verification, certificates and compliance reports.",
    tags: ["Supply chain", "QR verification", "Blockchain anchoring"],
    page: "/teeproof",
    action: { label: "Get it on Google Play", href: TRACE_PLAY_URL },
  },
  {
    icon: Smartphone,
    name: "TeeCapture",
    badge: "Live on Google Play",
    desc: "The offline-first companion for field agents: log events, scan QR codes, and capture GPS and photo evidence with no internet connection.",
    tags: ["Offline-first", "GPS & photos", "Sync"],
    page: "/teecapture",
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
  {
    icon: Fuel,
    name: "TeeFleet",
    badge: "Live",
    desc: "Fleet operations with live GPS dispatch, digital fare collection, owner/SACCO settlement, payroll and fuel fraud prevention backed by GPS cross-checks.",
    tags: ["Fare collection", "Settlement", "Payroll", "Fuel fraud prevention", "GPS tracking"],
    page: "/products/teefleet",
    action: { label: "Sign up", href: TEEFLEET_SIGNUP_LINK, external: false },
  },
];

interface OpenSourceProduct {
  icon: typeof QrCode;
  name: string;
  desc: string;
  tags: string[];
  page: string;
  repo: string;
  quickstart: string[];
  note: string;
}

const openSourceProducts: OpenSourceProduct[] = [
  {
    icon: MessageSquare,
    name: "TeeDesk",
    desc: "AI-assisted customer support platform with a chat widget, admin dashboard, knowledge base, ticket triage, sentiment analysis and WhatsApp integration.",
    tags: ["Python", "RAG", "Ollama", "WhatsApp", "MIT"],
    page: "/teedesk",
    repo: TEEDESK_REPO,
    quickstart: [`git clone ${TEEDESK_REPO}.git`, "cd teedesk && docker compose up -d"],
    note: "self-hosted, no paid AI API required",
  },
];

const Products = () => (
  <>
    <SEO route="/products" />

    <section className="relative py-20 gradient-hero">
      <div className="container mx-auto text-center animate-fade-in">
        <SectionHeading
          as="h1"
          label="Our Products"
          title="What We Build, Ourselves"
          description="Beyond client work, we design, ship and run our own products: some live today, some open source."
        />
      </div>
    </section>

    {/* Live products */}
    <section className="py-10">
      <div className="container mx-auto">
        <h2 className="font-display font-bold text-2xl mb-2">Live Products</h2>
        <p className="text-muted-foreground text-sm mb-8">Real products, real users, available today.</p>
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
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
        <div className="grid gap-6">
          {openSourceProducts.map((p) => (
            <div
              key={p.name}
              className="rounded-lg border border-border shadow-sm hover:border-primary/40 hover:shadow-md transition-all duration-300 bg-card overflow-hidden grid lg:grid-cols-[1.15fr_1fr]"
            >
              <div className="p-7 lg:p-8 flex flex-col gap-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><p.icon className="text-primary" size={24} /></div>
                  <h3 className="font-display font-bold text-xl">{p.name}</h3>
                  <Badge variant="outline">Open source</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{t}</span>)}</div>
                <div className="flex flex-wrap gap-3 mt-auto pt-3">
                  <Button size="sm" asChild>
                    <a href={p.repo} target="_blank" rel="noopener noreferrer"><Github className="mr-2" size={14} /> View on GitHub</a>
                  </Button>
                  <Button size="sm" variant="outline" asChild><Link to={p.page}>Learn more<span className="sr-only"> about {p.name}</span> <ArrowRight className="ml-2" size={14} /></Link></Button>
                </div>
              </div>
              <div className="bg-[#0d1117] p-6 lg:p-8 flex flex-col justify-center gap-2.5">
                <div className="flex items-center gap-1.5 mb-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                {p.quickstart.map((line) => (
                  <div key={line} className="flex gap-2 font-mono text-[12.5px] leading-relaxed text-white/90">
                    <span className="text-white/30 select-none">$</span>
                    <span className="break-all">{line}</span>
                  </div>
                ))}
                <div className="font-mono text-[12.5px] text-white/30 mt-1.5"># {p.note}</div>
              </div>
            </div>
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
