import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Boxes, Building2, FlaskConical, HelpCircle, ShoppingCart, Truck, Users, Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaitlistDialog } from "@/components/WaitlistDialog";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";

const challenges = [
  { title: "Three systems that disagree", desc: "A spreadsheet for customers, a till for sales, a notebook (or nothing) for stock. Each gap is a place for money or inventory to quietly go missing." },
  { title: "Credit sales nobody tracks", desc: "Selling to repeat customers on credit is common in wholesale and retail, but without a real system, knowing who owes what depends on memory." },
  { title: "No single view of a customer", desc: "A sales relationship and a transaction history should be the same record, not two things an owner has to mentally reconcile." },
];

const modules = {
  foundational: [
    { icon: Users, name: "CRM", desc: "Contacts, leads, pipelines and follow-up reminders. The first module we're building, deliberately." },
    { icon: ShoppingCart, name: "POS & Sales", desc: "Checkout, transactions and receipts, connected to the same customer and stock records." },
    { icon: Boxes, name: "Inventory", desc: "Stock levels and movements that update automatically when a sale happens, not a separate count to reconcile later." },
  ],
  planned: [
    { icon: Wallet, name: "Finance", desc: "Income, expenses and payment reconciliation, including credit-sale balance tracking." },
    { icon: Truck, name: "Procurement", desc: "Suppliers and purchase orders, for when stock replenishment needs its own workflow." },
    { icon: Building2, name: "Multi-branch", desc: "Consolidated visibility across locations, once the single-branch experience is proven." },
  ],
};

const openQuestions = [
  "What's the real competitive wedge beyond an integrated workflow: price, a specific underserved segment, or something else?",
  "Should the Finance module replace real double-entry bookkeeping, or stay at an operational money-tracking level?",
  "Which communication channels, if any, does the CRM module need: none, WhatsApp, or more?",
  "What should this actually cost a Kenyan SME, per month?",
];

const TeeFlow = () => {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  return (
  <>
    <WaitlistDialog product="teeflow" open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    <SEO route="/products/teeflow" />

    <section className="relative min-h-[70vh] flex items-center justify-center gradient-hero overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in py-24">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-primary">In Development · Integrated Business Management Platform</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"><span className="gradient-text">TeeFlow</span></h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          Customers, sales, stock and money: one connected system, not three disconnected tools. TeeFlow is
          being built for businesses that sell repeatedly to known customers, often on credit terms, and are
          currently stitching that together by hand.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="px-8" onClick={() => setWaitlistOpen(true)}>Join the Waitlist</Button>
          <Button size="lg" variant="outline" className="px-8" asChild><Link to="/book-consultation">Talk to Us About It</Link></Button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground max-w-xl mx-auto">
          TeeFlow is in active research and design, not yet available for purchase. We'd rather tell you that
          plainly than let a page imply otherwise.
        </p>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="The problem" title="What TeeFlow is actually solving" description="Grounded in real Kenyan market research, not an assumption." />
        <div className="mt-14 grid sm:grid-cols-3 gap-6">
          {challenges.map((c) => (
            <div key={c.title} className="bg-card border border-border shadow-sm rounded-lg p-6 hover:border-primary/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <h3 className="font-display font-semibold mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-card py-24">
      <div className="container mx-auto grid lg:grid-cols-2 gap-10">
        <div className="bg-card border border-border rounded-lg p-8">
          <h2 className="font-display font-semibold text-lg mb-3">Who it's for</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Retail and wholesale SMEs, starting with businesses that sell repeatedly to known customers,
            often on credit, where tracking who owes what is a real, daily problem, not an edge case.
            This specific profile is deliberate: it's the segment where TeeFlow's core idea (one connected
            system) actually matters most, not just any small business.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-8">
          <h2 className="font-display font-semibold text-lg mb-3">What ships first</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The CRM module, plus the minimum sale-to-stock connection needed to prove the platform's real
            thesis, not every module at once. We're deliberately avoiding turning the first release into
            an oversized ERP.
          </p>
        </div>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="Planned capability" title="How we're thinking about the modules" description="Foundational modules ship first; the rest follows real usage, not a fixed roadmap." />
        <div className="mt-14 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Foundational</h3>
            <div className="space-y-4">
              {modules.foundational.map((m) => (
                <div key={m.name} className="bg-card border border-border shadow-sm rounded-lg p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><m.icon className="text-primary" size={18} /></div>
                  <div><h4 className="font-display font-semibold text-sm mb-1">{m.name}</h4><p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Planned, later</h3>
            <div className="space-y-4">
              {modules.planned.map((m) => (
                <div key={m.name} className="bg-card border border-border shadow-sm rounded-lg p-5 flex items-start gap-4 opacity-80">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><m.icon className="text-primary" size={18} /></div>
                  <div><h4 className="font-display font-semibold text-sm mb-1">{m.name}</h4><p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section-card py-24">
      <div className="container mx-auto">
        <div className="bg-card border border-border rounded-lg p-8 md:p-10 max-w-3xl mx-auto flex items-start gap-5">
          <FlaskConical className="text-primary shrink-0 mt-1" size={28} />
          <div>
            <h2 className="font-display font-bold text-xl mb-3">How we're approaching this</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              TeeFlow's direction is grounded in real Kenya-focused market and competitive research, not an
              assumption. We looked directly at Odoo (whose M-Pesa POS support turns out to require a paid
              third-party add-on, not a native feature), Vendly (a Kenyan all-in-one platform that already
              bundles CRM with ERP, real evidence this shape of product has local precedent), and WhatsApp-first
              CRM tools like HelloDuty and ChatDaddy before deciding what TeeFlow should and shouldn't try to be.
              We also ran a real discovery-interview programme design, targeting wholesale and distribution
              businesses specifically, before committing engineering time.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="Still open" title="What we haven't decided yet" description="We'd rather show you the real open questions than a polished story with the uncertainty hidden." />
        <div className="mt-14 max-w-2xl mx-auto space-y-4">
          {openQuestions.map((q) => (
            <div key={q} className="flex items-start gap-3 bg-card border border-border rounded-lg p-5">
              <HelpCircle className="text-primary shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-muted-foreground leading-relaxed">{q}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-card py-24">
      <div className="container mx-auto text-center">
        <SectionHeading label="Get involved" title="Want to help shape TeeFlow?" description="We're talking to real businesses before we build. If this problem sounds familiar, we'd genuinely like to hear how you deal with it today." />
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" onClick={() => setWaitlistOpen(true)}>Join the Waitlist <ArrowRight className="ml-2" size={16} /></Button>
          <Button size="lg" variant="outline" asChild><Link to="/">Back to Teevexa</Link></Button>
        </div>
      </div>
    </section>
  </>
  );
};

export default TeeFlow;
