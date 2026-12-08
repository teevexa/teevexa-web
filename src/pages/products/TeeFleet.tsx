import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Bus, HelpCircle, MapPin, ScaleIcon, Truck, Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaitlistDialog } from "@/components/WaitlistDialog";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";

const challenges = [
  { title: "Cash reconciliation, manually", desc: "Fare collection and settlement between driver, vehicle owner and SACCO largely runs on cash and manual bookkeeping today." },
  { title: "Disputes over who's owed what", desc: "Manual reconciliation across three or more parties is slow, error-prone, and a real source of disputes and leakage." },
  { title: "Poor vehicle-level visibility", desc: "Operators often can't see actual per-vehicle performance clearly enough to manage it." },
];

const modules = [
  { icon: Bus, name: "Fleet operations", desc: "Vehicle, driver and trip records in one place." },
  { icon: Wallet, name: "Digital fare collection", desc: "Recording fares against a trip and a vehicle, built on licensed payment rails (M-Pesa, Airtel Money)." },
  { icon: Truck, name: "Settlement & reconciliation", desc: "Splitting collected revenue accurately between driver, owner and SACCO, the product's real domain complexity." },
  { icon: MapPin, name: "Fleet monitoring", desc: "Likely GPS-based vehicle tracking, in the spirit of (but separate from) Teevexa Trace Field's location tooling." },
];

const TeeFleet = () => {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  return (
  <>
    <WaitlistDialog product="teefleet" open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    <SEO route="/products/teefleet" />

    <section className="relative min-h-[70vh] flex items-center justify-center gradient-hero overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in py-24">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-primary">In Development · Fleet & Transport Management</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"><span className="gradient-text">TeeFleet</span></h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          Digital fare collection with automatic, auditable settlement across every party in the money
          chain, for SACCOs and transport operators currently running on cash and manual reconciliation.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="px-8" onClick={() => setWaitlistOpen(true)}>Join the Waitlist</Button>
          <Button size="lg" variant="outline" className="px-8" asChild><Link to="/book-consultation">Talk to Us About It</Link></Button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground max-w-xl mx-auto">
          TeeFleet remains an approved product we intend to build and launch. It's also the most
          domain-complex product in our new portfolio, with a real regulatory question we're resolving
          properly: see below.
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto">
        <SectionHeading label="The problem" title="What TeeFleet is aiming to solve" description="A real, specific, regulated-adjacent operational pain point in Kenya's matatu/bus transport sector." />
        <div className="mt-10 grid sm:grid-cols-3 gap-6">
          {challenges.map((c) => (
            <div key={c.title} className="bg-card border border-border shadow-sm rounded-lg p-6 hover:border-primary/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <h3 className="font-display font-semibold mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-card py-16">
      <div className="container mx-auto">
        <div className="bg-card border border-border rounded-lg p-8 max-w-2xl mx-auto">
          <h2 className="font-display font-semibold text-lg mb-3">Who it's for</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            SACCOs (savings and credit cooperative organisations operating matatu/bus fleets) and individual
            fleet or vehicle owners, within or outside a SACCO structure. This is a genuinely different
            customer profile from our other new products: multi-party settlement between driver, owner
            and SACCO has no equivalent complexity elsewhere in our portfolio.
          </p>
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto">
        <SectionHeading label="Planned capability" title="How we're thinking about the modules" description="A single route and vehicle's fare-collection-and-settlement loop first, proven with one real operator, before broader fleet management." />
        <div className="mt-10 grid sm:grid-cols-2 gap-6">
          {modules.map((m) => (
            <div key={m.name} className="bg-card border border-border shadow-sm rounded-lg p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><m.icon className="text-primary" size={18} /></div>
              <div><h4 className="font-display font-semibold text-sm mb-1">{m.name}</h4><p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-card py-16">
      <div className="container mx-auto">
        <div className="bg-card border-2 border-primary/30 rounded-lg p-8 md:p-10 max-w-3xl mx-auto flex items-start gap-5">
          <ScaleIcon className="text-primary shrink-0 mt-1" size={28} />
          <div>
            <h2 className="font-display font-bold text-xl mb-3">The regulatory question we're resolving first</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Operating settlement across driver, vehicle owner and SACCO, on top of a licensed payment
              rail like M-Pesa, may carry its own regulatory requirements in Kenya. This is a real,
              unresolved question we're working through with qualified legal counsel, not something we're
              guessing at or quietly ignoring. We're not treating this complexity as a reason to abandon
              TeeFleet; it's a reason to sequence the settlement engine's design carefully, after we have
              a real answer, rather than before.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto">
        <SectionHeading label="Still open" title="What we haven't decided yet" description="We'd rather show you the real open questions than a polished story with the uncertainty hidden." />
        <div className="mt-10 max-w-2xl mx-auto space-y-4">
          {[
            "What's the real regulatory path for fare-collection settlement at this scale in Kenya? Being resolved with legal counsel, not assumed.",
            "Is there an existing pilot SACCO or operator relationship, or does one need to be found before the MVP can be meaningfully validated?",
            "Given this product's domain complexity relative to our other new products, how should it be sequenced against them?",
          ].map((q) => (
            <div key={q} className="flex items-start gap-3 bg-card border border-border rounded-lg p-5">
              <HelpCircle className="text-primary shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-muted-foreground leading-relaxed">{q}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-card py-16">
      <div className="container mx-auto text-center">
        <SectionHeading label="Get involved" title="Want to help shape TeeFleet?" description="If you operate a SACCO or a fleet and recognise this problem, we'd like to hear how fare collection and settlement actually work for you today." />
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" onClick={() => setWaitlistOpen(true)}>Join the Waitlist <ArrowRight className="ml-2" size={16} /></Button>
          <Button size="lg" variant="outline" asChild><Link to="/">Back to Teevexa</Link></Button>
        </div>
      </div>
    </section>
  </>
  );
};

export default TeeFleet;
