import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import SEO from "@/components/SEO";
import PlayStoreButton from "@/components/PlayStoreButton";
import { FIELD_PLAY_URL } from "@/lib/links";
import fieldScanQr from "@/assets/screenshots/field-scan-qr.jpg";
import {
  QrCode, MapPin, Camera, Wifi, WifiOff, Smartphone,
  ClipboardList, History, Route, ArrowRight,
  CheckCircle2, Layers, Leaf, Factory, Truck, Package,
  Users, ScanLine, ShieldCheck, RefreshCw, CheckCheck, Mic,
} from "lucide-react";

const features = [
  {
    icon: ScanLine,
    title: "QR & Barcode Scanning",
    desc: "Scan any product, batch, or location code in under a second. Supports QR, Code 128, and EAN barcode formats.",
  },
  {
    icon: ClipboardList,
    title: "Event Logging",
    desc: "Record supply chain events, from harvest and processing to packaging, shipping and receiving, with structured forms designed for field workers.",
  },
  {
    icon: QrCode,
    title: "QR Code Generation",
    desc: "Generate and print QR codes for new products or batches directly from the app. Assign codes in the field without going back to the office.",
  },
  {
    icon: Route,
    title: "Route Tracker",
    desc: "Start a GPS breadcrumb trail for a transport leg. Distance, elapsed time and waypoints keep recording even if the screen locks or the app is backgrounded.",
  },
  {
    icon: MapPin,
    title: "GPS Location Tagging",
    desc: "Every event is automatically tagged with GPS coordinates. No manual entry: the app captures location silently in the background.",
  },
  {
    icon: Camera,
    title: "Photo Evidence",
    desc: "Attach photos directly to events as proof. Damaged goods, quality inspections, packaging conditions, documented with a tap.",
  },
  {
    icon: Mic,
    title: "Voice Notes",
    desc: "Record a short voice note on any event log, for context that's faster to say than to type.",
  },
  {
    icon: History,
    title: "Event History",
    desc: "Access your team's full event history. Filter by date, location, or event type. Everything your field team recorded is searchable.",
  },
  {
    icon: WifiOff,
    title: "Offline-First",
    desc: "Works completely without internet. Events are stored locally and sync to TeeProof automatically when connectivity is restored.",
  },
];

const workflow = [
  {
    icon: Leaf,
    actor: "Farmer / Harvester",
    event: "Harvest",
    desc: "Opens the app in the field, logs the harvest event with location, notes, a photo and an optional voice note, with or without internet.",
  },
  {
    icon: Factory,
    actor: "Processing Plant",
    event: "Processing",
    desc: "Scans the incoming batch QR code, records processing steps, quality checks, and outputs a new QR for the processed product.",
  },
  {
    icon: ShieldCheck,
    actor: "Quality Inspector",
    event: "Inspection",
    desc: "Scans the product, attaches inspection photos and notes. Anyone watching this batch on the TeeProof dashboard is notified the moment it's logged.",
  },
  {
    icon: Truck,
    actor: "Logistics / Driver",
    event: "Shipment",
    desc: "Logs departure and starts a live Route Tracker session for the leg: GPS breadcrumb trail, distance and elapsed time, recorded even if the phone is locked.",
  },
  {
    icon: Package,
    actor: "Warehouse / Retailer",
    event: "Receiving",
    desc: "Scans the delivery, confirms receipt, and the complete journey is now on the blockchain, ready for consumer QR verification.",
  },
];

const TeeCapture = () => (
  <>
    <SEO route="/teecapture" />

    {/* ── Hero ── */}
    <section className="relative py-20 md:py-28 gradient-hero overflow-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10 animate-fade-in">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Teevexa Product</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight mb-6">
            Tee<span className="gradient-text">Capture</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed mb-4">
            The offline-first mobile app that puts supply chain traceability in the hands of every field agent, whether they have internet or not.
          </p>
          <p className="text-sm text-muted-foreground mb-10">
            Part of the <Link to="/teeproof" className="text-primary hover:underline font-medium">TeeProof</Link> ecosystem ·
            Now on Google Play · Works in remote areas with zero connectivity
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <PlayStoreButton href={FIELD_PLAY_URL} app="TeeCapture" />
            <Button variant="outline" size="lg" className="text-base px-8" asChild>
              <Link to="/teeproof">Explore TeeProof <ArrowRight className="ml-2" size={18} /></Link>
            </Button>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <img
            src={fieldScanQr}
            alt="TeeCapture app showing the QR code scanner used to identify a product batch"
            className="w-full max-w-[280px] rounded-lg border border-border shadow-sm"
            width={768}
            height={1600}
          />
        </div>
      </div>
    </section>

    {/* ── Ecosystem callout ── */}
    <section className="section-teal py-10">
      <div className="container mx-auto">
        <div className="bg-card border border-border shadow-sm rounded-lg p-8 md:p-10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-14 h-14 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
              <Layers className="text-primary" size={28} />
            </div>
            <div className="flex-1">
              <h2 className="font-display font-bold text-xl mb-2">
                TeeCapture is the field arm of TeeProof
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                TeeProof and TeeCapture are both mobile apps, live on Google Play. TeeProof is where you monitor and manage: real-time verification, blockchain anchoring, certificates and the API. TeeCapture is what your supply chain workers carry in their pocket to log events on the ground. Together they close the loop: events recorded in the field appear in TeeProof in real time (or when connectivity returns). Every TeeProof plan includes TeeCapture for all your team members.
              </p>
            </div>
            <Button variant="outline" size="sm" asChild className="shrink-0">
              <Link to="/teeproof">View TeeProof <ArrowRight className="ml-1.5" size={14} /></Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* ── Offline-first emphasis ── */}
    <section className="py-10">
      <div className="container mx-auto">
        <SectionHeading
          label="Built for Africa"
          title="Works Everywhere. Even Where There's No Signal."
          description="Most supply chain apps assume reliable internet. African supply chains don't have that luxury."
        />
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-card border border-border shadow-sm rounded-lg p-8 border-2 border-destructive/20 hover:border-destructive/40 transition-all">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <WifiOff className="text-destructive" size={20} />
              </div>
              <h3 className="font-display font-semibold">The Problem with Other Apps</h3>
            </div>
            <ul className="space-y-3">
              {[
                "Require constant internet: fail in rural farms and remote areas",
                "Data loss when connection drops mid-recording",
                "No caching: starting the app needs network access",
                "Designed for Western last-mile logistics, not African first-mile collection",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-destructive mt-1 shrink-0">✕</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card border border-border shadow-sm rounded-lg p-8 border-2 border-primary/30 hover:border-primary/50 transition-all">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Wifi className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-semibold">How TeeCapture Works</h3>
            </div>
            <ul className="space-y-3">
              {[
                "All data stored locally first: internet is never required to log an event",
                "Automatic background sync when connectivity is detected",
                "Works in offline mode indefinitely: no data loss, no failed submissions",
                "Designed with rural African supply chains in mind from the first line of code",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* ── Features ── */}
    <section className="section-card py-10">
      <div className="container mx-auto">
        <SectionHeading
          label="Features"
          title="Everything a Field Agent Needs"
          description="Scan, log, generate, and verify, all in one app, all without needing to be online."
        />
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div key={f.title} className="bg-card border border-border shadow-sm rounded-lg p-6 group hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="text-primary group-hover:scale-110 transition-transform" size={20} />
              </div>
              <h3 className="font-display font-semibold text-sm mb-1.5">{f.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Supply chain workflow ── */}
    <section className="py-10">
      <div className="container mx-auto">
        <SectionHeading
          label="The Field Workflow"
          title="Every Actor. Every Handoff. Recorded."
          description="TeeCapture gives every player in your supply chain a structured way to record their step, and prove they did it."
        />
        <div className="mt-8 relative">
          <div className="absolute left-6 top-8 bottom-8 w-px bg-border/60 hidden md:block" />
          <div className="space-y-5">
            {workflow.map((step, i) => (
              <div key={step.event} className="flex gap-5 items-start bg-card border border-border shadow-sm rounded-lg p-6 hover:border-primary/30 transition-colors relative">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 z-10">
                  <step.icon className="text-primary" size={22} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1 flex-wrap">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">{step.event}</span>
                    <span className="text-xs text-muted-foreground">{step.actor}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
                {i < workflow.length - 1 && (
                  <RefreshCw size={12} className="text-border absolute -bottom-3 left-6 bg-background rounded-full p-0.5 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          The complete journey is anchored to the blockchain and surfaced on the TeeProof dashboard, ready for audit, certification, or consumer QR verification.
        </p>
      </div>
    </section>

    {/* ── Platform compatibility ── */}
    <section className="section-card py-10">
      <div className="container mx-auto text-center">
        <SectionHeading
          label="Platforms"
          title="Built for Android, iOS to follow"
          description="Available now on Google Play. An iOS version is planned."
        />
        <div className="mt-8 grid sm:grid-cols-3 gap-5">
          {[
            { icon: Smartphone, title: "iOS", desc: "Planned. Get in touch if you need iPhone support for your field team." },
            { icon: Smartphone, title: "Android", desc: "Available now on Google Play." },
            { icon: Users, title: "Team Management", desc: "Manage field agent accounts and permissions from the TeeProof dashboard." },
          ].map((item) => (
            <div key={item.title} className="bg-card border border-border shadow-sm rounded-lg p-6 group hover:border-primary/40 transition-all hover:-translate-y-1">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-semibold mb-2">{item.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── What's included with TeeProof ── */}
    <section className="py-10">
      <div className="container mx-auto">
        <SectionHeading
          label="Free to use"
          title="Free for Your Whole Field Team"
          description="TeeCapture and TeeProof are free while we launch, so your entire field team can get started today."
        />
        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          {[
            "Add your field agents at no cost during launch",
            "Real-time sync between TeeCapture and the TeeProof dashboard",
            "All events logged in TeeCapture appear instantly in your audit trail",
            "Field-generated QR codes integrate with TeeProof's verification flow",
            "Admin controls: activate, deactivate, or reassign field agents from the dashboard",
            "Audit log of every event by every agent, timestamped and GPS-tagged",
            "Save recurring events as templates and log them again in one tap",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3 bg-card border border-border shadow-sm rounded-lg p-4 hover:border-primary/30 transition-colors">
              <CheckCheck size={15} className="text-primary mt-0.5 shrink-0" />
              <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">Need an API, white-label or on-premise setup? <Link to="/contact" className="text-primary hover:underline">Talk to us</Link>.</p>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="section-navy py-10">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
          Put Traceability in Every <span className="gradient-text">Field Agent's Pocket</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-10">
          TeeCapture is live on Google Play. Download it, or book a demo to see the full Teevexa product lineup in action.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <PlayStoreButton href={FIELD_PLAY_URL} app="TeeCapture" className="px-10" />
          <Button variant="outline" size="lg" className="px-10 text-base bg-transparent text-foreground border-foreground/30 hover:bg-foreground/10" asChild>
            <Link to="/book-consultation">Book a Demo</Link>
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default TeeCapture;
