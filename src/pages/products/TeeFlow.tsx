import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowRightLeft, Banknote, Boxes, Building2, Check, CreditCard, FlaskConical,
  History, Mail, MessageCircle, MessageSquare, Receipt, ShieldCheck, ShoppingCart, Truck,
  Users, Wallet, Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import { teeflowFaqs as faqs } from "@/content/faqs";

const WHATSAPP_MESSAGE = encodeURIComponent("Hi, I'd like to learn more about TeeFlow for my business.");
const WHATSAPP_LINK = `https://wa.me/254783797132?text=${WHATSAPP_MESSAGE}`;
const CALL_LINK = "tel:+254783797132";
const SIGNUP_LINK = "https://teeflow.teevexa.com/signup";

const challenges = [
  { title: "Three systems that disagree", desc: "A spreadsheet for customers, a till for sales, a notebook (or nothing) for stock. Each gap is a place for money or inventory to quietly go missing." },
  { title: "Credit sales nobody tracks", desc: "Selling to repeat customers on credit is common in wholesale and retail, but without a real system, knowing who owes what depends on memory." },
  { title: "No single view of a customer", desc: "A sales relationship and a transaction history should be the same record, not two things an owner has to mentally reconcile." },
];

interface FeatureItem { icon: LucideIcon; name: string; desc: string }
interface FeatureGroup { label: string; blurb: string; items: FeatureItem[] }

const builtGroups: FeatureGroup[] = [
  {
    label: "Sell & manage customers",
    blurb: "Every sale and every customer relationship share the same record, not three separate ones.",
    items: [
      { icon: Users, name: "CRM", desc: "Contacts, pipeline and deal tracking, with automatic follow-up reminders tied to the same customer record as every sale." },
      { icon: ShoppingCart, name: "POS & Sales", desc: "Checkout, till and cash-shift management, and receipts, connected to the same customer and stock records." },
      { icon: Boxes, name: "Inventory", desc: "Stock levels, categories and batch tracking that update automatically the moment a sale happens." },
    ],
  },
  {
    label: "Buy, move & track stock",
    blurb: "What you buy, where it sits and how it moves between branches, in one place.",
    items: [
      { icon: Truck, name: "Procurement", desc: "Suppliers and purchase orders, with stock updating automatically when goods are received, and a cancel option before they do." },
      { icon: ArrowRightLeft, name: "Stock transfers", desc: "Move stock between branches without losing track of where anything actually is." },
      { icon: Building2, name: "Multi-branch", desc: "Branch-scoped stock and staff, with consolidated reporting across every location." },
    ],
  },
];

const connectedFlow = [
  { icon: Users, label: "Customer & deal", desc: "A pipeline deal and every sale reference the same customer record, not a duplicate one." },
  { icon: ShoppingCart, label: "Sale recorded", desc: "Checkout captures the sale and payment, M-Pesa, card or cash, tied to that same customer." },
  { icon: Boxes, label: "Stock & books update", desc: "The sale deducts stock automatically and posts to the ledger, no manual reconciliation step." },
];

const differentiatorItems: FeatureItem[] = [
  { icon: ShieldCheck, name: "Credit sales tracked automatically", desc: "Who owes what is a query against the same customer record as the sale, not something that depends on someone's memory." },
  { icon: CreditCard, name: "Native M-Pesa & card collection", desc: "Daraja and Pesapal, on the business's own merchant credentials, built into checkout and invoicing from day one, not a paid third-party add-on like it is on Odoo." },
];

const billingItems: FeatureItem[] = [
  { icon: Receipt, name: "Invoicing & recurring invoices", desc: "Bill a customer once, or on a recurring schedule, without rebuilding the same invoice by hand every cycle." },
  { icon: CreditCard, name: "Online payments", desc: "M-Pesa (Daraja) and card or mobile money (Pesapal) collection, on the business's own merchant credentials, not a shared or marked-up gateway." },
  { icon: Mail, name: "Email, SMS & WhatsApp delivery", desc: "Invoices and receipts sent the way your customers actually check messages, on your own email, SMS and WhatsApp credentials." },
];

const backOfficeItems: FeatureItem[] = [
  { icon: Wallet, name: "Finance", desc: "Real double-entry bookkeeping: chart of accounts, journal entries, bank reconciliation and financial reports, posted automatically behind every sale, payment and purchase order." },
  { icon: ShieldCheck, name: "KRA eTIMS compliance", desc: "Submit electronic tax invoices to KRA directly from a sale or invoice, opt-in per sale, for businesses that need it." },
  { icon: Banknote, name: "Payroll & employees", desc: "PAYE, NSSF, SHIF and Housing Levy calculated correctly for every employee, not a generic deduction guess." },
];

const oversightItems: FeatureItem[] = [
  { icon: Wrench, name: "Field service", desc: "Job scheduling and technician dispatch for businesses that send people out to do the work, not just sell from a counter." },
  { icon: MessageSquare, name: "Support cases", desc: "A numbered, closable ticket system for when something needs Teevexa's attention." },
  { icon: History, name: "Audit log", desc: "Every sensitive action recorded: who did it, and when." },
];

const pricingHighlights = [
  "One branch, one till, unlimited staff accounts",
  "CRM, POS & Sales, Inventory and Finance included",
  "Invoicing, Payroll and KRA eTIMS compliance included, not a paid add-on",
  "M-Pesa and card payment collection, via your own Daraja or Pesapal credentials",
  "Extra branches or tills: KES 2,000/month each",
  "Pay annually, save 10%",
  "No setup fee, ever",
];

const FeatureCard = ({ item }: { item: FeatureItem }) => (
  <div className="bg-card border border-border shadow-sm rounded-lg p-6 flex flex-col items-center text-center gap-3 hover:border-primary/40 hover:shadow-md transition-all duration-300">
    <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center"><item.icon className="text-primary" size={20} /></div>
    <div><h4 className="font-display font-semibold text-sm mb-1">{item.name}</h4><p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div>
  </div>
);

const GroupBlock = ({ group }: { group: FeatureGroup }) => (
  <div className="max-w-4xl mx-auto">
    <div className="text-center mb-5">
      <p className="text-sm font-semibold text-foreground">{group.label}</p>
      <p className="text-sm text-muted-foreground">{group.blurb}</p>
    </div>
    <div className="grid sm:grid-cols-3 gap-5">
      {group.items.map((item) => <FeatureCard key={item.name} item={item} />)}
    </div>
  </div>
);

const TeeFlow = () => {
  return (
  <>
    <SEO route="/products/teeflow" />

    <section className="relative py-20 gradient-hero overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-primary">Live · Integrated Business Management Platform</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"><span className="gradient-text">TeeFlow</span></h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          Customers, sales, stock and money: one connected system, not three disconnected tools. TeeFlow is
          built for retail, wholesale and distribution businesses that sell repeatedly to known customers,
          often on credit terms, and are currently stitching that together by hand.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="px-8" asChild>
            <a href={SIGNUP_LINK}>Start your free trial <ArrowRight className="ml-2" size={16} /></a>
          </Button>
          <Button size="lg" variant="outline" className="px-8" asChild>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2" size={18} /> Chat on WhatsApp
            </a>
          </Button>
        </div>
        <p className="mt-4 text-xs text-muted-foreground max-w-md mx-auto">
          A KES 1 charge confirms your payment method, then 7 days free, then KES 4,500/month.
          Prefer to talk first? <a href={CALL_LINK} className="text-primary hover:underline">Call +254 783 797 132</a>.
        </p>
      </div>
    </section>

    <section className="py-10">
      <div className="container mx-auto">
        <SectionHeading label="The problem" title="What TeeFlow is actually solving" description="Grounded in real Kenyan market research, not an assumption." />
        <div className="mt-8 grid sm:grid-cols-3 gap-6">
          {challenges.map((c) => (
            <div key={c.title} className="bg-card border border-border shadow-sm rounded-lg p-6 hover:border-primary/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <h3 className="font-display font-semibold mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-card py-10">
      <div className="container mx-auto grid lg:grid-cols-2 gap-10">
        <div className="bg-card border border-border rounded-lg p-8">
          <h2 className="font-display font-semibold text-lg mb-3">Who it's for</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Retail and wholesale SMEs that sell repeatedly to known customers, often on credit, where tracking
            who owes what is a real, daily problem, not an edge case. That's TeeFlow's real edge: not price
            alone, and not breadth for its own sake, but a connected system built specifically around
            credit-tracking and native Kenyan payment collection, built into the core rather than bolted on
            through a paid add-on.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-8">
          <h2 className="font-display font-semibold text-lg mb-3">What's actually built</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The full connected platform below is built, tested and running: CRM through POS, Inventory,
            Procurement, Invoicing, Finance and Payroll, plus KRA eTIMS compliance, Field Service, multi-branch
            management, and per-organisation email, SMS and WhatsApp delivery. TeeFlow is a live product, in
            active use by real businesses today, not a prototype.
          </p>
        </div>
      </div>
    </section>

    <section className="section-teal py-10">
      <div className="container mx-auto">
        <SectionHeading label="What's built" title="The connected platform, as it stands today" description="Grouped by what you're actually doing day to day, from a lead to money in the books, not a roadmap item." />

        <div className="mt-10 space-y-12">
          {builtGroups.map((group) => <GroupBlock key={group.label} group={group} />)}

          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl border border-primary/20 bg-card shadow-sm p-6 md:p-8">
              <div className="grid sm:grid-cols-3 gap-6">
                {connectedFlow.map((step, i) => (
                  <div key={step.label} className="relative flex items-start sm:flex-col sm:items-center gap-4 sm:text-center">
                    <div className="shrink-0 w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-xs">{i + 1}</div>
                    <div>
                      <step.icon className="text-primary mb-1.5 hidden sm:block mx-auto" size={20} />
                      <h4 className="font-display font-semibold text-sm mb-1">{step.label}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed sm:max-w-[15rem] sm:mx-auto">{step.desc}</p>
                    </div>
                    {i < connectedFlow.length - 1 && (
                      <ArrowRight className="hidden sm:block absolute top-2 -right-3 translate-x-1/2 text-primary/30" size={18} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 justify-center mb-5">
              <ShieldCheck className="text-primary" size={16} />
              <p className="text-sm font-semibold text-foreground">Our differentiator: credit sales, built in, not bolted on</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {differentiatorItems.map((m) => (
                <div key={m.name} className="bg-card border-2 border-primary/30 shadow-sm rounded-lg p-6 flex items-start gap-4 hover:border-primary/60 hover:shadow-md transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><m.icon className="text-primary" size={22} /></div>
                  <div><h4 className="font-display font-semibold text-base mb-1.5">{m.name}</h4><p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section-card py-10">
      <div className="container mx-auto">
        <SectionHeading label="Also included" title="More under the hood" description="The billing, tax and oversight work that usually lives in someone's head, or a spreadsheet nobody trusts." />
        <div className="mt-10 space-y-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-5">
              <p className="text-sm font-semibold text-foreground">Bill & collect payment</p>
              <p className="text-sm text-muted-foreground">Get paid the way Kenyan customers actually pay, and chase it less by hand.</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {billingItems.map((item) => <FeatureCard key={item.name} item={item} />)}
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-5">
              <p className="text-sm font-semibold text-foreground">Back office & compliance</p>
              <p className="text-sm text-muted-foreground">The accounting, tax and payroll work that usually lives in someone's head.</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {backOfficeItems.map((item) => <FeatureCard key={item.name} item={item} />)}
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-5">
              <p className="text-sm font-semibold text-foreground">Oversight</p>
              <p className="text-sm text-muted-foreground">Who can do what, a place for things that need attention, and a record of what actually happened.</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {oversightItems.map((item) => <FeatureCard key={item.name} item={item} />)}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-10">
      <div className="container mx-auto">
        <SectionHeading label="Pricing" title="One clear base price, grow as you need to" description="A single starting number, plus a small per-branch and per-till add-on if you grow. No maze of tiers, no setup fee." />
        <div className="mt-8 max-w-md mx-auto bg-card border border-border shadow-sm rounded-lg p-8 text-center hover:border-primary/40 hover:shadow-md transition-all duration-300">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Starting price</p>
          <p className="font-display font-bold text-5xl mb-1">
            KES 4,500<span className="text-lg font-medium text-muted-foreground">/month</span>
          </p>
          <p className="text-sm text-muted-foreground mb-6">Covers one branch and one till. Add more of either for KES 2,000/month each.</p>
          <ul className="text-sm text-muted-foreground leading-relaxed text-left space-y-2 mb-8">
            {pricingHighlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <Check className="text-primary shrink-0 mt-0.5" size={16} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <Button size="lg" className="w-full" asChild>
            <a href={SIGNUP_LINK}>Start your free trial <ArrowRight className="ml-2" size={16} /></a>
          </Button>
          <Button size="lg" variant="outline" className="w-full mt-3" asChild>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2" size={18} /> Chat on WhatsApp
            </a>
          </Button>
          <p className="text-xs text-muted-foreground mt-4">
            A KES 1 charge confirms your payment method before your 7-day free trial starts. This is the
            real starting price after that, not a placeholder.
          </p>
        </div>
      </div>
    </section>

    <section className="section-card py-10">
      <div className="container mx-auto">
        <div className="bg-card border border-border rounded-lg p-8 md:p-10 max-w-4xl mx-auto flex items-start gap-5">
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
              our sales team is actively onboarding retail, wholesale and distribution businesses onto it,
              not running a limited pilot. WhatsApp, SMS and email delivery for invoices and receipts are
              already live; a fully automated WhatsApp nudge triggered directly from a stale credit follow-up,
              rather than a manual resend, is next on our roadmap.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="py-10">
      <div className="container mx-auto">
        <SectionHeading label="FAQ" title="Questions we hear a lot" />
        <Accordion type="single" collapsible className="mt-8 max-w-4xl mx-auto bg-card border border-border shadow-sm rounded-lg overflow-hidden divide-y divide-border">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`f-${i}`} className="border-0 px-6">
              <AccordionTrigger className="text-sm font-semibold text-left hover:no-underline hover:text-primary py-5 gap-4">{f.q}</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>

    <section className="py-10">
      <div className="container mx-auto text-center">
        <SectionHeading label="Get started" title="Want to run your business on TeeFlow?" description="We're onboarding retail, wholesale and distribution businesses onto TeeFlow today. If this problem sounds familiar, let's talk about getting your business set up." />
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <a href={SIGNUP_LINK}>Start your free trial <ArrowRight className="ml-2" size={16} /></a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2" size={18} /> Chat on WhatsApp
            </a>
          </Button>
        </div>
        <Link to="/" className="mt-6 inline-block text-sm text-muted-foreground hover:text-primary hover:underline">Back to Teevexa</Link>
      </div>
    </section>
  </>
  );
};

export default TeeFlow;
