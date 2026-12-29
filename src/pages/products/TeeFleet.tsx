import { Link } from "react-router-dom";
import {
  ArrowRight, Banknote, Bus, Calculator, Check, Fuel, History,
  Mail, MapPin, MessageSquare, Navigation, Percent, Receipt, Route, ShieldCheck,
  Users, Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import { teefleetFaqs as faqs } from "@/content/faqs";

const EMAIL_LINK = "mailto:hello@teevexa.com";
const SIGNUP_LINK = "https://teefleet.teevexa.com/signup";
const LIVE_LINK = "https://teefleet.teevexa.com";

const challenges = [
  { title: "Cash reconciliation, manually", desc: "Fare collection across a fleet of vehicles largely runs on cash and manual bookkeeping today." },
  { title: "Settlement disputes, owner and SACCO", desc: "Splitting fare revenue between a vehicle's owners and the SACCO, then actually paying it out, is slow, error-prone and a real source of disputes." },
  { title: "Fuel fraud nobody catches", desc: "Fuel receipts are self-reported, with no independent check against them, a well-known way for a vehicle owner's money to quietly disappear." },
];

interface FeatureItem { icon: LucideIcon; name: string; desc: string }
interface FeatureGroup { label: string; blurb: string; items: FeatureItem[] }

const builtGroups: FeatureGroup[] = [
  {
    label: "Run the fleet",
    blurb: "Vehicles, people and trips, tracked automatically as they happen.",
    items: [
      { icon: Bus, name: "Vehicles, drivers & conductors", desc: "One system of record for the fleet, not a notebook in the office." },
      { icon: Navigation, name: "Live dispatch board", desc: "Vehicles and route geofences on a real map, refreshed automatically as trips move." },
      { icon: Route, name: "GPS-triggered trips", desc: "Define a route once. GPS pings start and complete each trip on their own." },
    ],
  },
];

const settlementFlow = [
  { icon: Wallet, label: "Fare collected", desc: "M-Pesa or Airtel Money, tied to a specific trip and vehicle." },
  { icon: Percent, label: "Split by ownership share", desc: "Calculated automatically for every vehicle, including shared ownership." },
  { icon: Banknote, label: "Paid out automatically", desc: "The SACCO's share posts to the books; the owner's share attempts a real transfer, falling back to manual only when it can't." },
];

const settleItems: FeatureItem[] = [
  { icon: Wallet, name: "Digital fare collection", desc: "Recording fares against a trip and a vehicle, built on licensed payment rails (M-Pesa, Airtel Money)." },
  { icon: Percent, name: "Owner & SACCO settlement", desc: "Revenue split by ownership share, not a flat assumption, so shared vehicles settle correctly too." },
  { icon: Banknote, name: "Real payouts, not promises", desc: "Owner payouts attempt a real M-Pesa or Airtel transfer automatically, before ever falling back to manual." },
];

const fraudModules: FeatureItem[] = [
  { icon: Fuel, name: "Fuel log & fraud flags", desc: "Per-vehicle fuel budgets, plus automatic flags for cost spikes, over-budget spend, multiple fills in a single day and missing odometer readings." },
  { icon: MapPin, name: "GPS fuel cross-check", desc: "Claimed odometer distance compared against GPS pings recorded during trips, flagging a mismatch only once there's enough location data to trust the comparison." },
];

const backOfficeItems: FeatureItem[] = [
  { icon: Calculator, name: "Double-entry accounting", desc: "A real chart of accounts, trial balance, income statement, balance sheet and cash flow, posted automatically behind every fare, fuel entry and payout." },
  { icon: Users, name: "Kenya-compliant payroll", desc: "PAYE, NSSF, SHIF and Housing Levy calculated correctly for drivers and conductors, with payslips emailed to staff." },
  { icon: Receipt, name: "Online subscription billing", desc: "Pay TeeFleet's own invoice by card or mobile money through Pesapal, no bank visit required." },
];

const oversightItems: FeatureItem[] = [
  { icon: MessageSquare, name: "Support cases", desc: "A numbered, closable ticket system for when something needs Teevexa's attention." },
  { icon: ShieldCheck, name: "Roles & invites", desc: "Owner, SACCO staff, accountant, driver and conductor accounts, invited directly by the owner." },
  { icon: History, name: "Audit log", desc: "Every sensitive action recorded: who did it, and from where." },
];

const pricingHighlights = [
  "One flat rate, however many vehicles you run",
  "Fleet operations, live dispatch, fare collection and settlement included",
  "Kenya-compliant payroll and double-entry accounting included",
  "Fuel log and GPS fraud cross-check included, no add-on fee",
  "No setup fee",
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

const TeeFleet = () => {
  return (
  <>
    <SEO route="/products/teefleet" />

    <section className="relative py-20 gradient-hero overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-primary">Live · Fleet & Transport Management</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"><span className="gradient-text">TeeFleet</span></h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          Digital fare collection with automatic settlement between vehicle owners and SACCOs, Kenya-compliant
          payroll for drivers and conductors, and fuel fraud prevention backed by GPS cross-checks. Built for
          SACCOs and vehicle owners currently running on cash and manual reconciliation.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="px-8" asChild>
            <a href={SIGNUP_LINK}>Sign up <ArrowRight className="ml-2" size={16} /></a>
          </Button>
          <Button size="lg" variant="outline" className="px-8" asChild>
            <a href={EMAIL_LINK}>
              <Mail className="mr-2" size={18} /> Request a demo
            </a>
          </Button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground max-w-xl mx-auto">
          KES 1,750/vehicle/month, flat. SACCOs and vehicle owners can sign up and start using TeeFleet
          today at <a href={LIVE_LINK} className="text-primary hover:underline">teefleet.teevexa.com</a>.
          Questions or want a demo first? Email <a href={EMAIL_LINK} className="text-primary hover:underline">hello@teevexa.com</a>.
        </p>
      </div>
    </section>

    <section className="py-10">
      <div className="container mx-auto">
        <SectionHeading label="The problem" title="What TeeFleet actually solves" description="A real, specific operational pain point in Kenya's matatu/bus transport sector." />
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
            SACCOs (savings and credit cooperative organisations operating matatu/bus fleets) and individual
            fleet or vehicle owners, within or outside a SACCO structure. Settlement between a vehicle's
            owner(s) and the SACCO has no real equivalent elsewhere in our product lineup, and it's the
            problem TeeFleet is built around.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-8">
          <h2 className="font-display font-semibold text-lg mb-3">What's actually built</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The full modules below are built, tested and running: fleet operations with live GPS dispatch,
            digital fare collection, owner/SACCO settlement with real mobile-money payouts, Kenya-compliant
            payroll and double-entry accounting, and fuel fraud prevention backed by real GPS cross-checks.
            TeeFleet is a live product, in active use today, not a prototype.
          </p>
        </div>
      </div>
    </section>

    <section className="section-teal py-10">
      <div className="container mx-auto">
        <SectionHeading label="What's built" title="Everything below is live, not a roadmap item" description="Grouped by what you're actually doing day to day, from a fare in a passenger's hand to money in the right account." />

        <div className="mt-10 space-y-12">
          {builtGroups.map((group) => <GroupBlock key={group.label} group={group} />)}

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-5">
              <p className="text-sm font-semibold text-foreground">Collect & settle</p>
              <p className="text-sm text-muted-foreground">From a fare in a passenger's hand to money in the right account.</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {settleItems.map((item) => <FeatureCard key={item.name} item={item} />)}
            </div>

            <div className="mt-6 rounded-2xl border border-primary/20 bg-card shadow-sm p-6 md:p-8">
              <div className="grid sm:grid-cols-3 gap-6">
                {settlementFlow.map((step, i) => (
                  <div key={step.label} className="relative flex items-start sm:flex-col sm:items-center gap-4 sm:text-center">
                    <div className="shrink-0 w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-xs">{i + 1}</div>
                    <div>
                      <step.icon className="text-primary mb-1.5 hidden sm:block mx-auto" size={20} />
                      <h4 className="font-display font-semibold text-sm mb-1">{step.label}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed sm:max-w-[15rem] sm:mx-auto">{step.desc}</p>
                    </div>
                    {i < settlementFlow.length - 1 && (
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
              <p className="text-sm font-semibold text-foreground">Our differentiator: fuel fraud prevention</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {fraudModules.map((m) => (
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
        <SectionHeading label="Also included" title="More under the hood" description="The accounting, payroll and support work that usually lives in someone's head, or a spreadsheet nobody trusts." />
        <div className="mt-10 space-y-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-5">
              <p className="text-sm font-semibold text-foreground">Run the back office</p>
              <p className="text-sm text-muted-foreground">The accounting and payroll that usually lives in someone's head.</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {backOfficeItems.map((item) => <FeatureCard key={item.name} item={item} />)}
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-5">
              <p className="text-sm font-semibold text-foreground">Support & oversight</p>
              <p className="text-sm text-muted-foreground">Who can do what, and a record of what actually happened.</p>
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
        <SectionHeading label="Pricing" title="One flat rate per vehicle" description="A single number per vehicle, not a maze of tiers. Settlement, payroll, accounting and fuel fraud prevention are bundled in, not paid add-ons." />
        <div className="mt-8 max-w-md mx-auto bg-card border border-border shadow-sm rounded-lg p-8 text-center hover:border-primary/40 hover:shadow-md transition-all duration-300">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Per vehicle</p>
          <p className="font-display font-bold text-5xl mb-1">
            KES 1,750<span className="text-lg font-medium text-muted-foreground">/vehicle/month</span>
          </p>
          <p className="text-sm text-muted-foreground mb-6">For every vehicle under your SACCO or your own fleet.</p>
          <ul className="text-sm text-muted-foreground leading-relaxed text-left space-y-2 mb-8">
            {pricingHighlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <Check className="text-primary shrink-0 mt-0.5" size={16} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <Button size="lg" className="w-full" asChild>
            <a href={SIGNUP_LINK}>Sign up <ArrowRight className="ml-2" size={16} /></a>
          </Button>
          <Button size="lg" variant="outline" className="w-full mt-3" asChild>
            <a href={EMAIL_LINK}>
              <Mail className="mr-2" size={18} /> Request a demo
            </a>
          </Button>
        </div>
      </div>
    </section>

    <section className="section-card py-10">
      <div className="container mx-auto">
        <div className="bg-card border border-border rounded-lg p-8 md:p-10 max-w-4xl mx-auto flex items-start gap-5">
          <ShieldCheck className="text-primary shrink-0 mt-1" size={28} />
          <div>
            <h2 className="font-display font-bold text-xl mb-3">How fuel fraud prevention actually works</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every fuel entry is logged against a vehicle with a permanent, attributed record, something
              most SACCOs and owners have never had at all. It's flagged automatically for cost spikes
              against that vehicle's own recent trend, spend crossing a set budget mid-period, more than one
              fill-up logged in a single day, and missing odometer readings. On top of that, while a driver
              has a trip in progress, TeeFleet records GPS location pings and compares the distance they
              trace against the odometer distance claimed in a fuel entry, flagging a mismatch only when
              there's enough GPS coverage to trust the comparison. We built and tested this deliberately
              conservatively: it's a fraud <em>flag</em> for a human to review, not an automatic accusation,
              and it's designed to avoid false positives from thin GPS data rather than chase every possible
              case.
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
        <SectionHeading label="Get started" title="Want to run your fleet on TeeFleet?" description="SACCOs and vehicle owners can sign up and start using TeeFleet today. If this problem sounds familiar, let's get your fleet set up." />
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <a href={SIGNUP_LINK}>Sign up <ArrowRight className="ml-2" size={16} /></a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={EMAIL_LINK}>
              <Mail className="mr-2" size={18} /> Request a demo
            </a>
          </Button>
        </div>
        <Link to="/" className="mt-6 inline-block text-sm text-muted-foreground hover:text-primary hover:underline">Back to Teevexa</Link>
      </div>
    </section>
  </>
  );
};

export default TeeFleet;
