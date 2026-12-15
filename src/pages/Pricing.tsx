import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Globe, HelpCircle, MessageCircle, Shield, ShoppingCart, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import PlayStoreButton from "@/components/PlayStoreButton";
import { FIELD_PLAY_URL, TRACE_PLAY_URL } from "@/lib/links";

const TEEFLOW_SIGNUP_LINK = "https://teeflow.teevexa.com/signup";
const TEEFLOW_WHATSAPP_LINK = `https://wa.me/254783797132?text=${encodeURIComponent("Hi, I'd like to learn more about TeeFlow for my business.")}`;

const teeflowIncludes = [
  "One branch, unlimited staff accounts",
  "CRM, POS & Sales, Inventory and Finance included",
  "M-Pesa and card payment collection, via your own Daraja or Pesapal credentials",
  "No setup fee",
];

const freeIncludes = [
  "Teevexa Trace and Teevexa Field, both on Google Play",
  "Batch tracking, QR verification pages and the real-time dashboard",
  "Offline-first field logging with GPS and photo evidence",
  "Certificates and compliance reports",
  "Public batch verification for your buyers",
];

const enterpriseIncludes = [
  "API access and integrations with your ERP or retail systems",
  "White-label or on-premise deployment",
  "Onboarding and training for your field teams",
  "Custom compliance reporting",
  "Priority support",
];

const faqs = [
  {
    q: "Is Teevexa Trace really free?",
    a: "Yes. Teevexa Trace and Teevexa Field are free to use while we launch. There is no credit card and no trial clock.",
  },
  {
    q: "Will it always be free?",
    a: "We plan to introduce paid plans later, once the products are established. When that happens, existing users will get clear advance notice, and your data will never be deleted or held back.",
  },
  {
    q: "How does blockchain anchoring work?",
    a: "When a field agent logs a supply chain event, we anchor a cryptographic hash of that record to the Polygon blockchain, creating a publicly verifiable timestamp that shows on the product's consumer-facing verification page. Anchoring is being rolled out progressively.",
  },
  {
    q: "Do I need Teevexa Field as well as Teevexa Trace?",
    a: "Field agents use Teevexa Field to log events, even offline. Producers, exporters and buyers use Teevexa Trace to see the results and verify batches. Both are free.",
  },
  {
    q: "I need an API, white-labelling or on-premise deployment.",
    a: "Get in touch. We work with larger organisations on custom setups and will scope it with you.",
  },
];

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <SEO route="/pricing" />

      <section className="relative py-24 gradient-hero overflow-hidden">
        <div className="container mx-auto text-center relative z-10 animate-fade-in">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">Pricing</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight">
            Three products, <span className="gradient-text">three real prices</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            TeeFlow runs on a flat monthly price. Teevexa Trace and Teevexa Field cost nothing to use today, while we launch.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <PlayStoreButton href={TRACE_PLAY_URL} app="Teevexa Trace" />
            <PlayStoreButton href={FIELD_PLAY_URL} app="Teevexa Field" variant="outline" />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Trace: for producers, exporters and buyers · Field: for field agents</p>
        </div>
      </section>

      <section className="py-10 section-card">
        <div className="container mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-card border border-border shadow-sm rounded-lg p-8 flex flex-col">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4"><ShoppingCart className="text-primary" size={18} /></div>
            <h2 className="font-display font-bold text-2xl">TeeFlow</h2>
            <p className="font-display font-bold text-3xl mt-2 mb-1">KES 4,000<span className="text-sm font-medium text-muted-foreground">/month</span></p>
            <p className="text-sm text-muted-foreground mb-6">For one retail, wholesale or distribution business, one branch.</p>
            <ul className="space-y-3 mb-8 flex-1">
              {teeflowIncludes.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm"><Check size={15} className="text-primary mt-0.5 shrink-0" />{f}</li>
              ))}
            </ul>
            <div className="flex flex-col gap-2">
              <Button asChild>
                <a href={TEEFLOW_SIGNUP_LINK}>Start your free trial <ArrowRight className="ml-2" size={14} /></a>
              </Button>
              <Button variant="outline" asChild>
                <a href={TEEFLOW_WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2" size={14} /> Chat on WhatsApp</a>
              </Button>
            </div>
            <Link to="/products/teeflow" className="mt-3 text-center text-xs text-muted-foreground hover:text-primary hover:underline">Learn more about TeeFlow</Link>
          </div>
          <div className="bg-card border border-border shadow-sm rounded-lg border border-primary/40 p-8 shadow-lg shadow-primary/10 relative">
            <span className="absolute -top-3 left-6 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">Available now</span>
            <h2 className="font-display font-bold text-2xl">Free during launch</h2>
            <p className="text-sm text-muted-foreground mt-1 mb-6">Everything you need to start tracing.</p>
            <ul className="space-y-3">
              {freeIncludes.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm"><Check size={15} className="text-primary mt-0.5 shrink-0" />{f}</li>
              ))}
            </ul>
          </div>
          <div className="bg-card border border-border shadow-sm rounded-lg border border-border p-8">
            <h2 className="font-display font-bold text-2xl">Enterprise & integrations</h2>
            <p className="text-sm text-muted-foreground mt-1 mb-6">For larger organisations with custom needs.</p>
            <ul className="space-y-3 mb-8">
              {enterpriseIncludes.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm"><Check size={15} className="text-primary mt-0.5 shrink-0" />{f}</li>
              ))}
            </ul>
            <Button variant="outline" className="w-full" asChild>
              <Link to="/contact">Talk to us <ArrowRight size={14} className="ml-1.5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-10 section-teal">
        <div className="container mx-auto">
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Shield, title: "Your data stays yours", desc: "Your records are never sold, and never deleted if plans change." },
              { icon: Globe, title: "Built for the field", desc: "Offline-first, so agents can log events even without a connection." },
              { icon: Zap, title: "Start in minutes", desc: "Download the app, create an account and log your first batch." },
            ].map((s) => (
              <div key={s.title} className="flex flex-col items-center text-center gap-2">
                <s.icon size={22} className="text-primary mb-1" />
                <h3 className="font-semibold text-sm">{s.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto">
          <SectionHeading label="FAQ" title="Frequently Asked Questions" />
          <div className="mt-8 space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="bg-card border border-border shadow-sm rounded-lg border border-border overflow-hidden">
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium hover:text-primary transition-colors gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{faq.q}</span>
                  <HelpCircle size={16} className={`shrink-0 transition-transform ${openFaq === i ? "rotate-180 text-primary" : "text-muted-foreground"}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-3">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
