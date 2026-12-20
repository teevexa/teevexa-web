import { Link } from "react-router-dom";
import PlayStoreButton from "@/components/PlayStoreButton";
import { TRACE_PLAY_URL } from "@/lib/links";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import traceLiveTracking from "@/assets/screenshots/trace-live-tracking.jpg";
import {
  QrCode, MapPin, Clock, Shield, Leaf, Eye, Lock,
  ArrowRight, CheckCircle2, Layers, Globe, Smartphone, Zap, Bell,
  CheckCheck, X, Bitcoin, Database, Workflow, TrendingUp
} from "lucide-react";

const features = [
  { icon: QrCode, title: "QR Verification", desc: "Scan any product to verify its origin, journey, and authenticity in seconds." },
  { icon: MapPin, title: "Farm-to-Export Tracking", desc: "Full supply chain visibility from farm gate to international markets." },
  { icon: Clock, title: "Freshness Tracking", desc: "Set a shelf-life timer per batch and see live fresh, approaching-expiry or expired status based on the last recorded event." },
  { icon: Shield, title: "Tamper-Proof Records", desc: "Blockchain-backed immutable audit trail no one can alter." },
  { icon: Eye, title: "Real-Time Monitoring", desc: "A live GPS map of every tracked batch, with blockchain verification status at a glance." },
  { icon: Lock, title: "Compliance Ready", desc: "Built-in support for EU Deforestation Regulation, EUDR, and ISO standards." },
];

const useCases = [
  { icon: Leaf, title: "Agriculture", desc: "Track crops from planting to retail shelves with full traceability." },
  { icon: Globe, title: "Export & Trade", desc: "Digital certificates of origin and automated customs documentation." },
  { icon: Layers, title: "Manufacturing", desc: "Component-level tracking for quality assurance and recalls." },
  { icon: Smartphone, title: "Consumer Trust", desc: "Let your customers scan and verify product authenticity." },
];

const freeIncludes = [
  "Batch tracking, QR verification pages and the real-time dashboard",
  "Offline-first field logging with GPS and photo evidence, via TeeCapture",
  "Certificates and compliance reports",
  "Public batch verification for your buyers",
];


const TeeProof = () => {
  return (
    <>
      <SEO route="/teeproof" />
      {/* Hero */}
      <section className="relative py-20 md:py-28 gradient-hero overflow-hidden">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10 animate-fade-in">
          <div className="text-center lg:text-left">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Now live on Google Play
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight">
              Tee<span className="gradient-text">Proof</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Blockchain-powered traceability platform bringing transparency, trust, and compliance to supply chains across Africa and beyond.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <PlayStoreButton href={TRACE_PLAY_URL} app="TeeProof" />
              <Button variant="outline" size="lg" className="text-base px-8" asChild>
                <a href="#features">Explore Features</a>
              </Button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img
              src={traceLiveTracking}
              alt="TeeProof app showing a live GPS tracking map for a verified shipment"
              className="w-full max-w-[280px] rounded-lg border border-border shadow-sm"
              width={777}
              height={1600}
            />
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="section-teal py-10">
        <div className="container mx-auto text-center">
          <SectionHeading label="The Problem" title="Supply Chains Lack Transparency" />
          <p className="mt-4 max-w-2xl mx-auto text-sm text-muted-foreground">
            Buyers increasingly require proof of where a product came from before they'll pay for it, especially with regulations like the EU Deforestation Regulation now in force. Producers who can't show that proof don't always get rejected outright: more often, they just lose access to the premium markets and buyers that pay the most for it.
          </p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { stat: "$467B", label: "in counterfeit goods traded globally each year", source: "OECD/EUIPO, 2021" },
              { stat: "~60%", label: "of consumers won't buy from a brand whose origin claims they don't trust", source: "Oritain, 2026" },
              { stat: "~30%", label: "of EU food-safety violations (2008–2013) involved African shipments", source: "GlobalFood study" },
            ].map((s) => (
              <div key={s.stat} className="bg-card border border-border shadow-sm rounded-lg p-6 text-center">
                <p className="text-3xl font-display font-bold gradient-text">{s.stat}</p>
                <p className="text-sm text-muted-foreground mt-2">{s.label}</p>
                <p className="text-xs text-muted-foreground/60 mt-2">{s.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-10 section-card">
        <div className="container mx-auto">
          <SectionHeading label="Features" title="Everything You Need for Full Traceability" description="Built for enterprises and smallholders alike." />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-card border border-border shadow-sm rounded-lg p-6 group hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
                <f.icon className="text-primary mb-4 group-hover:scale-110 transition-transform" size={32} />
                <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-10">
        <div className="container mx-auto">
          <SectionHeading label="How It Works" title="Simple. Powerful. Transparent." />
          <div className="mt-8 space-y-8">
            {[
              { step: "01", title: "Register Your Products", desc: "Onboard your supply chain data: farms, facilities, processes, and certifications." },
              { step: "02", title: "Track Every Step", desc: "Each handoff, transformation, and movement is recorded on the blockchain." },
              { step: "03", title: "Verify Instantly", desc: "Consumers, regulators, and partners scan a QR code to see the full journey." },
              { step: "04", title: "Report & Comply", desc: "Generate compliance reports for EUDR, organic certifications, and fair trade standards." },
            ].map((s) => (
              <div key={s.step} className="flex gap-6 items-start bg-card border border-border shadow-sm rounded-lg p-6">
                <span className="text-3xl font-display font-bold gradient-text shrink-0">{s.step}</span>
                <div>
                  <h3 className="font-display font-semibold text-lg">{s.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-10 section-card">
        <div className="container mx-auto">
          <SectionHeading label="Use Cases" title="Built for Multiple Industries" />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((u) => (
              <div key={u.title} className="bg-card border border-border shadow-sm rounded-lg p-6 text-center group hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
                <u.icon className="mx-auto text-primary mb-3 group-hover:scale-110 transition-transform" size={32} />
                <h3 className="font-display font-semibold">{u.title}</h3>
                <p className="text-xs text-muted-foreground mt-2">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-10">
        <div className="container mx-auto text-center">
          <SectionHeading label="Technology" title="Enterprise-Grade Infrastructure" />
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Shield, label: "Blockchain" },
              { icon: Bell, label: "Push Notifications" },
              { icon: Globe, label: "Cloud-Native" },
              { icon: Smartphone, label: "Mobile-First" },
            ].map((t) => (
              <div key={t.label} className="bg-card border border-border shadow-sm rounded-lg p-4 text-center">
                <t.icon className="mx-auto text-primary mb-2" size={24} />
                <p className="text-sm font-medium">{t.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Blockchain */}
      <section className="py-10">
        <div className="container mx-auto">
          <SectionHeading
            label="The Technology"
            title="Why Blockchain?"
            description="Not every problem needs a blockchain, but supply chain trust is exactly the problem it was built to solve."
          />
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { icon: Database, title: "Immutable Ledger", desc: "Once a record is written, it cannot be altered or deleted, by anyone, including us. Every handoff, test result, and certification is permanent." },
              { icon: Workflow, title: "Decentralised Verification", desc: "No single party controls the truth. Farmers, exporters, regulators, and consumers all read from the same tamper-proof source." },
              { icon: TrendingUp, title: "Polygon Network", desc: "We run on Polygon (an Ethereum L2), chosen for its low transaction cost, speed, and proven enterprise adoption in supply chain and ESG reporting." },
            ].map((item) => (
              <div key={item.title} className="bg-card border border-border shadow-sm rounded-lg p-6 group hover:border-primary/40 transition-all duration-300">
                <item.icon className="text-primary mb-4" size={28} />
                <h3 className="font-display font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Differentiation */}
      <section className="py-10 section-card">
        <div className="container mx-auto">
          <SectionHeading
            label="Why TeeProof"
            title="Built for Africa, Ready for the World"
            description="Most traceability platforms are designed for Western markets and bolt on Africa as an afterthought. We started in Africa."
          />
          <div className="mt-8 overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 pr-6 font-semibold text-foreground">Feature</th>
                  <th className="py-3 px-4 text-center font-semibold text-primary">TeeProof</th>
                  <th className="py-3 px-4 text-center text-muted-foreground font-medium">Generic Platforms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {[
                  ["Offline-first mobile for field agents", true, false],
                  ["EUDR & African export certification support", true, "partial"],
                  ["QR scan with no app required (web-based)", true, "partial"],
                  ["Live GPS route tracking for transport legs", true, false],
                  ["Per-batch freshness / shelf-life tracking", true, false],
                  ["Push alerts when a watched batch gets a new event", true, false],
                  ["Blockchain-backed immutable audit trail", true, true],
                ].map(([feature, us, them]) => (
                  <tr key={String(feature)} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 pr-6 text-muted-foreground">{feature}</td>
                    <td className="py-3 px-4 text-center">
                      <CheckCheck size={16} className="mx-auto text-success" />
                    </td>
                    <td className="py-3 px-4 text-center">
                      {them === true
                        ? <CheckCheck size={16} className="mx-auto text-success/50" />
                        : them === "partial"
                        ? <span className="text-warning text-xs font-medium">Partial</span>
                        : <X size={16} className="mx-auto text-destructive/60" />
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Free while we launch */}
      <section className="py-10">
        <div className="container mx-auto">
          <SectionHeading
            label="Pricing"
            title="Free While We Launch"
            description="TeeProof and TeeCapture are free to use today, no credit card and no trial clock. We'll introduce paid plans once the products are established, with advance notice and no data loss for existing users."
          />
          <div className="mt-8 max-w-2xl mx-auto grid sm:grid-cols-2 gap-3">
            {freeIncludes.map((item) => (
              <div key={item} className="flex items-start gap-3 bg-card border border-border shadow-sm rounded-lg p-4">
                <CheckCheck size={15} className="text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <PlayStoreButton href={TRACE_PLAY_URL} app="TeeProof" />
            <p className="mt-5 text-xs text-muted-foreground">Need an API, white-label or on-premise setup? <Link to="/contact" className="text-primary hover:underline">Talk to us</Link>.</p>
          </div>
        </div>
      </section>

      {/* Developer & Verify tools */}
      <section className="section-card py-10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border shadow-sm rounded-lg p-7 hover:border-primary/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <QrCode className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">Verify a Product</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Have a batch ID or QR code? Enter it to view the complete supply chain journey, GPS events, and blockchain-anchored provenance record.
              </p>
              <Button variant="outline" size="sm" asChild>
                <Link to="/verify">Open Verifier <ArrowRight className="ml-2" size={14} /></Link>
              </Button>
            </div>
            <div className="bg-card border border-border shadow-sm rounded-lg p-7 hover:border-primary/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">Developer API</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Integrate TeeProof into your existing systems. REST API for provenance verification and batch lookups, so your own systems can check a batch's status without opening the app.
              </p>
              <Button variant="outline" size="sm" asChild>
                <Link to="/api-docs">View API Docs <ArrowRight className="ml-2" size={14} /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-navy py-10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold">
            Start Tracing <span className="gradient-text">Today</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Download TeeProof, and pair it with TeeCapture for your field agents.
          </p>
          <div className="mt-8 flex justify-center"><PlayStoreButton href={TRACE_PLAY_URL} app="TeeProof" /></div>
        </div>
      </section>

    </>
  );
};

export default TeeProof;
