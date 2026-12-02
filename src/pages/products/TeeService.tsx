import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Calendar, ClipboardList, HelpCircle, Users, Wallet, Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaitlistDialog } from "@/components/WaitlistDialog";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";

const challenges = [
  { title: "Dispatch by phone call", desc: "Jobs assigned verbally or over WhatsApp, with nothing written down anywhere a second person can check." },
  { title: "No shared job history", desc: "No record of what a technician actually did on site, what parts were used, or whether the work was ever followed up." },
  { title: "Payment status is a guess", desc: "Whether a completed job was actually invoiced and paid often depends on someone remembering to mention it." },
];

const modules = {
  foundational: [
    { icon: Calendar, name: "Job scheduling & dispatch", desc: "Assigning and tracking jobs against technicians and customers." },
    { icon: Wrench, name: "Work orders", desc: "What was done, what parts were used, and whether it's complete." },
  ],
  planned: [
    { icon: Users, name: "Customer & service history", desc: "One timeline per customer, not a filing cabinet of paper job sheets." },
    { icon: Wallet, name: "Invoicing", desc: "Turning a completed job into an invoice without re-entering the details." },
  ],
};

const openQuestions = [
  "Is a dedicated mobile app needed for technicians at launch, or does a mobile-responsive web app suffice initially? A real build-cost decision, not a detail.",
  "Is there a specific trade or region to target first, or should this be trade-agnostic from the start?",
  "Is there a specific service business already interested in piloting this?",
];

const TeeService = () => {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  return (
  <>
    <WaitlistDialog product="teeservice" open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    <SEO route="/products/teeservice" />

    <section className="relative min-h-[70vh] flex items-center justify-center gradient-hero overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in py-24">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-primary">In Development · Field Service Management</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"><span className="gradient-text">TeeService</span></h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          A shared record of who's doing which job, for which customer, and whether they got paid for it.
          Built for repair, maintenance and installation businesses currently running on phone calls and paper.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="px-8" onClick={() => setWaitlistOpen(true)}>Join the Waitlist</Button>
          <Button size="lg" variant="outline" className="px-8" asChild><Link to="/book-consultation">Talk to Us About It</Link></Button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground max-w-xl mx-auto">
          TeeService is in early research, not yet available for purchase.
        </p>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="The problem" title="What TeeService is aiming to solve" description="No shared job history means no way to know if a technician showed up, what they found, or whether the customer paid, until something goes wrong." />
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
      <div className="container mx-auto">
        <div className="bg-card border border-border rounded-lg p-8 max-w-2xl mx-auto">
          <h2 className="font-display font-semibold text-lg mb-3 flex items-center gap-2"><ClipboardList className="text-primary" size={20} /> Who it's for</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Service businesses with field technicians (repair, maintenance and installation trades),
            typically a handful to a few dozen technicians. We're deliberately targeting real SMEs here,
            not enterprise field-service operations with their own dispatch software already.
          </p>
        </div>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="Planned capability" title="How we're thinking about the modules" description="Scheduling and work orders first; invoicing and a connected customer history follow." />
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
        <p className="mt-6 text-sm text-muted-foreground max-w-2xl mx-auto text-center leading-relaxed">
          One deliberate connection point: TeeService is planned to integrate with TeeFlow's CRM module for
          customer and service history, rather than building a second, separate customer database.
        </p>
      </div>
    </section>

    <section className="section-card py-24">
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

    <section className="py-24">
      <div className="container mx-auto text-center">
        <SectionHeading label="Get involved" title="Want to help shape TeeService?" description="If you run a repair, maintenance or installation business and recognise this problem, we'd like to hear how you handle it today." />
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" onClick={() => setWaitlistOpen(true)}>Join the Waitlist <ArrowRight className="ml-2" size={16} /></Button>
          <Button size="lg" variant="outline" asChild><Link to="/">Back to Teevexa</Link></Button>
        </div>
      </div>
    </section>
  </>
  );
};

export default TeeService;
