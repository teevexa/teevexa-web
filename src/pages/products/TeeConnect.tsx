import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Calendar, HeartHandshake, HelpCircle, MessageCircle, Users, Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaitlistDialog } from "@/components/WaitlistDialog";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";

const challenges = [
  { title: "Membership lists in spreadsheets", desc: "Who's an active member, since when, and in what status, tracked by one volunteer's memory as much as any record." },
  { title: "Dues collected, rarely reconciled", desc: "Cash or ad hoc mobile-money transfers with no shared record of who's paid and who hasn't." },
  { title: "Events run through WhatsApp groups", desc: "No real attendance record, no reliable way to reach everyone, and no history once the conversation scrolls past." },
];

const modules = {
  foundational: [
    { icon: Users, name: "Membership records", desc: "Who belongs, since when, and in what status." },
    { icon: Wallet, name: "Dues & contributions", desc: "Tracking payments and outstanding balances per member." },
  ],
  planned: [
    { icon: Calendar, name: "Events", desc: "Organising and communicating about gatherings, meetings and activities." },
    { icon: HeartHandshake, name: "Communication", desc: "Reaching members as a group or individually, without a separate messaging tool." },
  ],
};

const openQuestions = [
  "Which organisation type should we serve first: a club, a religious organisation, an alumni group? Each means something slightly different by “membership management.”",
  "Is there a specific organisation already interested in piloting this?",
  "Do payments or contributions carry tax or regulatory implications (for example, a religious organisation's donation records) we need to review first?",
];

const TeeConnect = () => {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  return (
  <>
    <WaitlistDialog product="teeconnect" open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    <SEO route="/products/teeconnect" />

    <section className="relative min-h-[70vh] flex items-center justify-center gradient-hero overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in py-24">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-primary">In Development · Membership & Organisation Management</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"><span className="gradient-text">TeeConnect</span></h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          A shared, affordable system for membership records, dues collection and event management,
          for associations, clubs, religious organisations and alumni groups currently running on
          spreadsheets, cash, and WhatsApp groups.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="px-8" onClick={() => setWaitlistOpen(true)}>Join the Waitlist</Button>
          <Button size="lg" variant="outline" className="px-8" asChild><Link to="/book-consultation">Talk to Us About It</Link></Button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground max-w-xl mx-auto">
          TeeConnect is in early research, not yet available for purchase, and we haven't yet picked which
          organisation type to serve first. That's one of the open questions below, honestly.
        </p>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="The problem" title="What TeeConnect is aiming to solve" description="Knowing who's an active member, who's paid, and reaching everyone about an event shouldn't depend on one volunteer's memory." />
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
          <h2 className="font-display font-semibold text-lg mb-3 flex items-center gap-2"><MessageCircle className="text-primary" size={20} /> Who it's for</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Associations, clubs, religious organisations and alumni groups, a genuinely broad and varied
            target. A church's needs and an alumni association's needs overlap but aren't identical, which
            is exactly why picking one organisation type to serve well first, rather than trying to be
            configurable for everyone at once, is one of our open decisions below.
          </p>
        </div>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="Planned capability" title="How we're thinking about the modules" description="A member registration and dues foundation first; events and deeper engagement follow." />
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
        <SectionHeading label="Get involved" title="Want to help shape TeeConnect?" description="If you run an association, club, congregation or alumni group and recognise this problem, we'd like to hear how you handle it today." />
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" onClick={() => setWaitlistOpen(true)}>Join the Waitlist <ArrowRight className="ml-2" size={16} /></Button>
          <Button size="lg" variant="outline" asChild><Link to="/">Back to Teevexa</Link></Button>
        </div>
      </div>
    </section>
  </>
  );
};

export default TeeConnect;
