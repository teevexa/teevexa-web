import { Link } from "react-router-dom";
import {
  ArrowRight, Boxes, Building2, Check, CreditCard, FlaskConical, HelpCircle, MessageCircle, Phone, ShoppingCart, Truck, Users, Wallet, Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import { teeflowFaqs as faqs } from "@/content/faqs";

const WHATSAPP_MESSAGE = encodeURIComponent("Hi, I'd like to learn more about TeeFlow for my business.");
const WHATSAPP_LINK = `https://wa.me/254783797132?text=${WHATSAPP_MESSAGE}`;
const CALL_LINK = "tel:+254783797132";

const challenges = [
  { title: "Three systems that disagree", desc: "A spreadsheet for customers, a till for sales, a notebook (or nothing) for stock. Each gap is a place for money or inventory to quietly go missing." },
  { title: "Credit sales nobody tracks", desc: "Selling to repeat customers on credit is common in wholesale and retail, but without a real system, knowing who owes what depends on memory." },
  { title: "No single view of a customer", desc: "A sales relationship and a transaction history should be the same record, not two things an owner has to mentally reconcile." },
];

const modules = [
  { icon: Users, name: "CRM", desc: "Contacts, leads, pipelines and follow-up reminders, tied to the same customer record as every sale and payment." },
  { icon: ShoppingCart, name: "POS & Sales", desc: "Checkout, transactions and receipts, connected to the same customer and stock records." },
  { icon: Boxes, name: "Inventory", desc: "Stock levels and movements that update automatically when a sale happens, not a separate count to reconcile later." },
  { icon: Wallet, name: "Finance", desc: "Real double-entry bookkeeping, auto-posted from sales, payments and purchase orders. Not a simplified money tracker." },
  { icon: Truck, name: "Procurement", desc: "Suppliers and purchase orders, with stock updating automatically when goods are received." },
  { icon: Building2, name: "Multi-branch", desc: "Branch-scoped stock and consolidated reporting across locations." },
  { icon: CreditCard, name: "Online payments", desc: "Per-organisation M-Pesa (Daraja) and card/mobile money (Pesapal) payment collection, built on the business's own credentials." },
  { icon: Wrench, name: "Field service", desc: "Job scheduling, technician dispatch and work-order completion for businesses that send people out to do the work, not just sell from a counter." },
];

const pricingHighlights = [
  "One branch, unlimited staff accounts",
  "CRM, POS & Sales, Inventory and Finance included",
  "M-Pesa and card payment collection, via your own Daraja or Pesapal credentials",
  "No setup fee",
];

const openQuestions = [
  "What's the real competitive wedge beyond an integrated workflow: price, a specific underserved segment, or something else?",
  "Which early businesses are the best fit to pilot the credit-tracking workflow with first, and what would earn their trust with this kind of data?",
  "Which communication channels, if any, should the CRM module add next: WhatsApp, SMS, or is the current setup enough for now?",
];

const TeeFlow = () => {
  return (
  <>
    <SEO route="/products/teeflow" />

    <section className="relative min-h-[70vh] flex items-center justify-center gradient-hero overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in py-24">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-primary">Live · Integrated Business Management Platform</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"><span className="gradient-text">TeeFlow</span></h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          Customers, sales, stock and money: one connected system, not three disconnected tools. TeeFlow is
          built for retail, wholesale and distribution businesses that sell repeatedly to known customers,
          often on credit terms, and are currently stitching that together by hand.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="px-8" asChild>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2" size={18} /> Chat on WhatsApp
            </a>
          </Button>
          <Button size="lg" variant="outline" className="px-8" asChild>
            <a href={CALL_LINK}>
              <Phone className="mr-2" size={18} /> Call +254 783 797 132
            </a>
          </Button>
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto">
        <SectionHeading label="The problem" title="What TeeFlow is actually solving" description="Grounded in real Kenyan market research, not an assumption." />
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
          <h2 className="font-display font-semibold text-lg mb-3">What's actually built</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The full connected platform below is built, tested and running: CRM through to Finance,
            Procurement, Multi-branch, online payment collection and Field Service. TeeFlow is a live
            product, in active use by real businesses today, not a prototype.
          </p>
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto">
        <SectionHeading label="What's built" title="The connected platform, as it stands today" description="Every module below is built, tested and running in production, not a roadmap item." />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {modules.map((m) => (
            <div key={m.name} className="bg-card border border-border shadow-sm rounded-lg p-5 flex flex-col gap-3 hover:border-primary/40 hover:shadow-md transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><m.icon className="text-primary" size={18} /></div>
              <div><h4 className="font-display font-semibold text-sm mb-1">{m.name}</h4><p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto">
        <SectionHeading label="Pricing" title="One flat price to start" description="A single number for a single branch, not a maze of tiers. Multi-branch pricing is still being worked out." />
        <div className="mt-10 max-w-md mx-auto bg-card border border-border shadow-sm rounded-lg p-8 text-center hover:border-primary/40 hover:shadow-md transition-all duration-300">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Single branch</p>
          <p className="font-display font-bold text-5xl mb-1">
            KES 4,000<span className="text-lg font-medium text-muted-foreground">/month</span>
          </p>
          <p className="text-sm text-muted-foreground mb-6">For one retail, wholesale or distribution business, one branch.</p>
          <ul className="text-sm text-muted-foreground leading-relaxed text-left space-y-2 mb-8">
            {pricingHighlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <Check className="text-primary shrink-0 mt-0.5" size={16} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <Button size="lg" className="w-full" asChild>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2" size={18} /> Chat on WhatsApp
            </a>
          </Button>
          <p className="text-xs text-muted-foreground mt-4">
            This is the real starting price, not a placeholder.
          </p>
        </div>
      </div>
    </section>

    <section className="section-card py-16">
      <div className="container mx-auto">
        <div className="bg-card border border-border rounded-lg p-8 md:p-10 max-w-3xl mx-auto flex items-start gap-5">
          <FlaskConical className="text-primary shrink-0 mt-1" size={28} />
          <div>
            <h2 className="font-display font-bold text-xl mb-3">How we got here</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              TeeFlow's direction is grounded in real Kenya-focused market and competitive research, not an
              assumption. We looked directly at Odoo (whose M-Pesa POS support turns out to require a paid
              third-party add-on, not a native feature), Vendly (a Kenyan all-in-one platform that already
              bundles CRM with ERP, real evidence this shape of product has local precedent), and WhatsApp-first
              CRM tools like HelloDuty and ChatDaddy, before deciding what TeeFlow should and shouldn't try to
              be. We ran a real discovery-interview programme targeting wholesale and distribution businesses
              before committing engineering time, then built the full platform above. It's live today, and
              our sales team is actively onboarding retail, wholesale and distribution businesses onto it.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto">
        <SectionHeading label="Still open" title="What we haven't decided yet" description="Building the platform answered the technical questions. These are the ones only time in the market can answer." />
        <div className="mt-10 max-w-2xl mx-auto space-y-4">
          {openQuestions.map((q) => (
            <div key={q} className="flex items-start gap-3 bg-card border border-border rounded-lg p-5">
              <HelpCircle className="text-primary shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-muted-foreground leading-relaxed">{q}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-card py-16">
      <div className="container mx-auto">
        <SectionHeading label="FAQ" title="Questions we hear a lot" />
        <Accordion type="single" collapsible className="mt-10 max-w-2xl mx-auto bg-card border border-border shadow-sm rounded-lg overflow-hidden divide-y divide-border">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`f-${i}`} className="border-0 px-6">
              <AccordionTrigger className="text-sm font-semibold text-left hover:no-underline hover:text-primary py-5 gap-4">{f.q}</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto text-center">
        <SectionHeading label="Get started" title="Want to run your business on TeeFlow?" description="We're onboarding retail, wholesale and distribution businesses onto TeeFlow today. If this problem sounds familiar, let's talk about getting your business set up." />
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp <ArrowRight className="ml-2" size={16} />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild><Link to="/">Back to Teevexa</Link></Button>
        </div>
      </div>
    </section>
  </>
  );
};

export default TeeFlow;
