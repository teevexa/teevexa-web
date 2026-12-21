import { Link } from "react-router-dom";
import { ArrowRight, Github, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import { TEEDESK_REPO } from "@/lib/links";

const projects = [
  {
    icon: MessageSquare,
    name: "TeeDesk",
    tagline: "AI-powered customer support platform",
    desc: "Chat widget, admin dashboard and knowledge base with automated ticket triage, sentiment analysis, human handoff and WhatsApp integration. Runs local LLMs via Ollama.",
    tags: ["Python", "WebSockets", "RAG", "Ollama", "WhatsApp"],
    repo: TEEDESK_REPO,
    page: "/teedesk",
  },
];

const OpenSource = () => (
  <>
    <SEO route="/open-source" />
    <section className="py-20 gradient-hero">
      <div className="container mx-auto text-center animate-fade-in">
        <SectionHeading as="h1" label="Open source" title="Built in the open" description="We build in public and give back. Use these projects, learn from them, and help make them better." />
      </div>
    </section>

    <section className="section-teal py-10">
      <div className="container mx-auto grid gap-6 max-w-md mx-auto">
        {projects.map((p) => (
          <div key={p.name} className="bg-card border border-border shadow-sm rounded-lg p-8 flex flex-col gap-5 hover:border-primary/40 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"><p.icon className="text-primary" size={24} /></div>
            <div>
              <h2 className="font-display font-bold text-2xl">{p.name}</h2>
              <p className="text-sm text-primary font-medium mt-0.5">{p.tagline}</p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">{p.desc}</p>
            <div className="flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{t}</span>)}</div>
            <div className="flex flex-wrap gap-3 pt-2 border-t border-border/30">
              <Button size="sm" asChild><a href={p.repo} target="_blank" rel="noopener noreferrer"><Github className="mr-2" size={14} /> GitHub</a></Button>
              {p.page && <Button size="sm" variant="outline" asChild><Link to={p.page}>Learn more<span className="sr-only"> about {p.name}</span> <ArrowRight className="ml-2" size={14} /></Link></Button>}
            </div>
          </div>
        ))}
      </div>
      <p className="text-center text-sm text-muted-foreground mt-8">
        Need help deploying or customising one of these for your business? <Link to="/contact" className="text-primary hover:underline">Talk to the Teevexa team</Link>.
      </p>
    </section>

    <section className="section-card py-10">
      <div className="container mx-auto text-center">
        <h2 className="font-display font-bold text-2xl mb-2">Want something like this built for you?</h2>
        <p className="text-muted-foreground text-sm mb-6">Tell us about your project and get a tailored quote by email within 24 hours.</p>
        <Button asChild size="lg"><Link to="/start-project">Get a Quote <ArrowRight className="ml-2" size={16} /></Link></Button>
      </div>
    </section>
  </>
);

export default OpenSource;
