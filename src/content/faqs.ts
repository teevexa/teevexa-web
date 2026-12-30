// FAQ copy shared by the pages and by their FAQPage structured data (so they can never disagree).

export interface Faq { q: string; a: string }

export const prototypeFaqs: Faq[] = [
  { q: "Which AI tools do you work with?", a: "Lovable, Bolt, v0, Replit, Cursor, Windsurf, Base44, ChatGPT/Claude-generated code and most React, Next.js, Vite or Flutter codebases. If you can share the code or a link, we can review it." },
  { q: "What if the prototype can't be salvaged?", a: "We tell you straight after the audit. If a rebuild of some or all of it is the better path, we'll re-quote before doing any work. You never pay for a rebuild without agreeing to it." },
  { q: "Could the price change later?", a: "Your quote sets out scope, price and timeline. If the scope changes we agree it with you first, with no surprises. Third-party fees (hosting, payment providers, SMS, AI usage) are billed by those providers directly." },
  { q: "Who owns the code?", a: "You do. You get the full repository, deployment access and handover documentation." },
  { q: "How fast can you start?", a: "Typically within a week of accepting the quote. Faster scheduling is available on request." },
  { q: "What if I need more than the sprint covers?", a: "Larger scopes (many custom features, native mobile apps or enterprise systems) are quoted as custom builds. We'll tell you in your quote which path fits." },
];

export const teeflowFaqs: Faq[] = [
  { q: "What is TeeFlow?", a: "TeeFlow is a connected business management platform for retail, wholesale and distribution businesses. It puts CRM, point-of-sale and sales, inventory, procurement, invoicing, finance, payroll and KRA tax compliance on one shared set of records, instead of a spreadsheet, a till and a stock count that all disagree with each other." },
  { q: "How much does TeeFlow cost?", a: "KES 4,500 per month, covering one branch and one till, with unlimited staff accounts. A KES 1 charge confirms your payment method up front, then you get 7 days free before billing starts. Need more? Extra branches and extra tills are each KES 2,000 per month. Pay annually and get 10% off the total. No setup fee, ever." },
  { q: "Why do I need to pay anything before my free trial starts?", a: "The KES 1 charge isn't really a cost: it confirms your M-Pesa, Airtel Money or card details actually work before you rely on TeeFlow for real sales. Your 7-day free trial only starts once it succeeds, so you're never left relying on a payment method that was never going to go through when real billing begins." },
  { q: "Does TeeFlow support M-Pesa and card payments?", a: "Yes. TeeFlow collects M-Pesa payments via Safaricom's Daraja API and card or mobile money payments via Pesapal, using the business's own merchant credentials, not a shared or marked-up gateway." },
  { q: "Is TeeFlow available outside Kenya?", a: "TeeFlow is built and priced for the Kenyan market today, with KES pricing and native M-Pesa support. If you're outside Kenya and interested, talk to us: we can tell you honestly whether it's a fit yet." },
  { q: "Is there a contract or lock-in?", a: "No setup fee and no long lock-in contract. TeeFlow is billed monthly." },
  { q: "How is TeeFlow different from Odoo or other business software?", a: "We looked directly at Odoo (whose M-Pesa POS support requires a paid third-party add-on, not a native feature), Vendly and WhatsApp-first CRM tools before building TeeFlow. The difference is a single connected platform with native Kenyan payment rails, built after real discovery interviews with wholesale and distribution businesses, not a generic template." },
  { q: "How do I get started with TeeFlow?", a: "Chat with us on WhatsApp or call +254 783 797 132. Our sales team is actively onboarding retail, wholesale and distribution businesses today." },
];

export const teefleetFaqs: Faq[] = [
  { q: "What is TeeFleet?", a: "TeeFleet is a fleet and transport management platform for SACCOs (savings and credit cooperative organisations operating matatu/bus fleets) and individual vehicle owners. It covers vehicle, driver and trip records with live GPS dispatch, digital fare collection, owner/SACCO settlement with real mobile-money payouts, Kenya-compliant payroll and accounting, and fuel fraud prevention, in one shared system instead of cash and manual bookkeeping." },
  { q: "How does TeeFleet help prevent fuel fraud?", a: "Every fuel entry is logged against a vehicle with an attributed record, flagged automatically for cost spikes, over-budget spend, multiple fills in a single day and missing odometer readings. TeeFleet also compares claimed odometer distance against GPS location pings recorded during trips, flagging a mismatch only when there's enough GPS coverage to trust the comparison, so a driver and attendant can't simply agree on an inflated receipt." },
  { q: "How much does TeeFleet cost?", a: "A flat KES 1,750 per vehicle, per month, whether you run one vehicle or a whole SACCO fleet. Settlement, payroll, accounting and fuel fraud prevention are all included at no extra cost." },
  { q: "Who gets paid through TeeFleet, and how?", a: "Vehicle owners and SACCOs are settled automatically: TeeFleet splits each fare by ownership share and either posts the SACCO's cut straight to the books or attempts a real M-Pesa/Airtel payout to the owner, falling back to a manual payout only when it can't. Drivers and conductors are paid separately, through TeeFleet's own Kenya-compliant payroll (PAYE, NSSF, SHIF and Housing Levy calculated correctly), not through fare settlement." },
  { q: "Who is TeeFleet for?", a: "Transport SACCOs, fleet operators and individual matatu or bus owners, whether or not they operate within a SACCO structure." },
  { q: "Is TeeFleet available outside Kenya?", a: "TeeFleet is built and priced for the Kenyan market today, with KES pricing and native M-Pesa/Airtel Money payment rails. If you're outside Kenya and interested, get in touch: we can tell you honestly whether it's a fit yet." },
  { q: "How do I get started with TeeFleet?", a: "Sign up directly at teefleet.teevexa.com. If you'd like a demo first, or have any questions, email hello@teevexa.com." },
];

export const contactFaqGroups: { group: string; items: Faq[] }[] = [
  {
    group: "Working with us",
    items: [
      {
        q: "How quickly do you respond to enquiries?",
        a: "We reply to all messages within one business day. Our core team operates on EAT (UTC+3), but we accommodate EST, CET, and PST consultations. Just mention your preferred time zone when you reach out.",
      },
      {
        q: "Do you work with startups or only enterprises?",
        a: "Both. We've built MVPs for early-stage startups and scaled platforms for large enterprises. Our approach adapts to your stage: lean and fast for startups, structured and compliant for enterprises.",
      },
      {
        q: "What does a typical engagement look like?",
        a: "Most projects follow a Discovery → Design → Build → Launch cycle. We kick off with a scoping call, align on requirements and milestones, then move into iterative sprints. You'll have a dedicated project manager and access to your own client portal throughout.",
      },
    ],
  },
  {
    group: "Scope & Pricing",
    items: [
      {
        q: "How do I get a project quote?",
        a: "Use our Start a Project page: describe your idea in your own words and answer five quick questions. We review it and email you a tailored quote within 24 hours, no account needed.",
      },
      {
        q: "What is your minimum project size?",
        a: "Every project is scoped individually, so we don't publish a minimum. Send us the details and you'll receive a clear quote by email within 24 hours. Smaller retainers and advisory arrangements are also available. Just ask.",
      },
      {
        q: "Do you offer ongoing maintenance after launch?",
        a: "Yes. We offer flexible retainer packages covering bug fixes, feature iterations, security patches, hosting management, and performance monitoring, so your product keeps improving after go-live.",
      },
    ],
  },
  {
    group: "Geography & Logistics",
    items: [
      {
        q: "What countries do you serve?",
        a: "We're headquartered in Nairobi, Kenya, and work remotely across Africa and with international clients in Europe and North America. No geography is off-limits. We operate entirely remote-first.",
      },
      {
        q: "Can I visit your office or meet in person?",
        a: "Absolutely. Our team is based in Nairobi and we welcome in-person meetings for local clients. For international clients, we use video calls and async tools. Most clients never need to travel.",
      },
    ],
  },
];
