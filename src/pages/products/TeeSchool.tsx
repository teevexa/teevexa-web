import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, GraduationCap, HelpCircle, MessageCircle, ShieldAlert, Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaitlistDialog } from "@/components/WaitlistDialog";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";

const challenges = [
  { title: "Paper records, slow answers", desc: "Who owes fees, who's been absent repeatedly, what a student scored last term. All harder to answer than they should be." },
  { title: "Fee collection with no reconciliation", desc: "Cash and ad hoc mobile-money payments with no shared, reliable record of who's paid." },
  { title: "Parent communication is informal", desc: "Phone calls and physical notices instead of a reliable, written channel parents actually see." },
];

const modules = {
  foundational: [
    { icon: GraduationCap, name: "Student records", desc: "Enrolment, class assignment and academic history in one place." },
    { icon: ShieldAlert, name: "Attendance", desc: "Daily attendance tracking without a paper register." },
  ],
  planned: [
    { icon: Wallet, name: "Fee tracking", desc: "Who's paid, who hasn't, and what's outstanding." },
    { icon: MessageCircle, name: "Parent communication", desc: "Reaching parents about attendance, fees or school updates." },
  ],
};

const openQuestions = [
  "What are the actual data-protection obligations for student and parent personal data (and any biometric attendance data) in the markets we'd serve? This needs explicit legal review before building, not after.",
  "Is timetabling genuinely in scope, given how complex real timetable-generation logic usually is relative to the rest of the product?",
  "Which target segment first: private schools, a specific region, a specific school size?",
];

const TeeSchool = () => {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  return (
  <>
    <WaitlistDialog product="teeschool" open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    <SEO route="/products/teeschool" />

    <section className="relative min-h-[70vh] flex items-center justify-center gradient-hero overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in py-24">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-primary">In Development · School Management Information System</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"><span className="gradient-text">TeeSchool</span></h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          Student records, attendance and fee tracking in one system, for schools currently managing all
          of it on paper or across disconnected spreadsheets.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="px-8" onClick={() => setWaitlistOpen(true)}>Join the Waitlist</Button>
          <Button size="lg" variant="outline" className="px-8" asChild><Link to="/book-consultation">Talk to Us About It</Link></Button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground max-w-xl mx-auto">
          TeeSchool is in early research, not yet available for purchase. This is also one of the most
          competitively crowded categories in our own market research, so we're being deliberately careful here.
        </p>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="The problem" title="What TeeSchool is aiming to solve" description="Especially real for smaller or lower-resourced schools, where paper and spreadsheets are the norm, not the exception." />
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
          <h2 className="font-display font-semibold text-lg mb-3">Who it's for</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Primary and secondary schools, likely private/independent schools initially. Public school
            systems often have government-mandated systems and procurement processes that are a very
            different sale. School administrators are the primary user; teachers and parents get narrower,
            secondary access.
          </p>
        </div>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto">
        <SectionHeading label="Planned capability" title="How we're thinking about the modules" description="Student records and attendance first. Fee tracking and parent communication follow. Timetabling is explicitly not assumed to be in scope (see below)." />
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
        <SectionHeading label="Get involved" title="Want to help shape TeeSchool?" description="If you run or administer a school and recognise this problem, we'd like to hear how you handle it today, and what would actually make you switch from what you use now." />
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" onClick={() => setWaitlistOpen(true)}>Join the Waitlist <ArrowRight className="ml-2" size={16} /></Button>
          <Button size="lg" variant="outline" asChild><Link to="/">Back to Teevexa</Link></Button>
        </div>
      </div>
    </section>
  </>
  );
};

export default TeeSchool;
