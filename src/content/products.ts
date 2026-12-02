import type { LucideIcon } from "lucide-react";
import {
  Users, ShoppingCart, Boxes, Wallet, Truck, Building2,
  Calendar, HeartHandshake, Wrench, ClipboardList, GraduationCap, Bus,
} from "lucide-react";

export type ProductStatus = "live" | "in-development";

export interface ProductModule {
  icon: LucideIcon;
  name: string;
  desc: string;
  phase: "Foundational" | "Planned";
}

export interface CommercialProduct {
  slug: string;
  name: string;
  category: string;
  status: ProductStatus;
  statusLabel: string;
  tagline: string;
  description: string;
  targetCustomer: string;
  problem: string;
  modules: ProductModule[];
  researchNote?: string;
}

export const commercialProducts: CommercialProduct[] = [
  {
    slug: "teeflow",
    name: "TeeFlow",
    category: "Integrated Business Management Platform",
    status: "in-development",
    statusLabel: "In Development",
    tagline: "Customers, sales, stock and money: one connected system, not three disconnected tools.",
    description:
      "TeeFlow is being built as a connected platform for businesses that currently stitch together a spreadsheet for customers, a standalone till for sales, and a separate (or no) system for stock: three sources of truth that routinely disagree with each other.",
    targetCustomer:
      "Retail and wholesale SMEs, starting with businesses that sell repeatedly to known customers, often on credit terms, where tracking who owes what is a real, daily problem, not an edge case.",
    problem:
      "A sale recorded in one place, a customer relationship tracked in another, and stock counted by hand. Each gap is a place for money or inventory to quietly go missing.",
    modules: [
      { icon: Users, name: "CRM", desc: "Contacts, leads, pipelines and follow-up reminders (the first module we're building, deliberately).", phase: "Foundational" },
      { icon: ShoppingCart, name: "POS & Sales", desc: "Checkout, transactions and receipts, connected to the same customer and stock records.", phase: "Foundational" },
      { icon: Boxes, name: "Inventory", desc: "Stock levels and movements that update automatically when a sale happens, not a separate count to reconcile later.", phase: "Foundational" },
      { icon: Wallet, name: "Finance", desc: "Income, expenses and payment reconciliation, including credit-sale balance tracking.", phase: "Planned" },
      { icon: Truck, name: "Procurement", desc: "Suppliers and purchase orders, for when stock replenishment needs its own workflow.", phase: "Planned" },
      { icon: Building2, name: "Multi-branch", desc: "Consolidated visibility across locations, once the single-branch experience is proven.", phase: "Planned" },
    ],
    researchNote:
      "TeeFlow's direction is grounded in real Kenyan market research, not an assumption. We looked directly at Odoo, Vendly and several WhatsApp-first CRM tools already operating in this market before deciding what TeeFlow should and shouldn't try to be.",
  },
  {
    slug: "teeconnect",
    name: "TeeConnect",
    category: "Membership and Organisation Management",
    status: "in-development",
    statusLabel: "In Development",
    tagline: "Membership, dues and communication for organisations that run on people, not transactions.",
    description:
      "TeeConnect is an early-direction product for associations, clubs and community organisations that currently track membership status, dues and events across a mix of spreadsheets, group chats and paper registers.",
    targetCustomer:
      "Associations, clubs, religious organisations and alumni groups. The initial focus is still being validated, not yet finalised.",
    problem:
      "Knowing who's an active member, who's paid their dues, and reaching everyone about an event shouldn't depend on one volunteer's memory.",
    modules: [
      { icon: Users, name: "Membership records", desc: "Who belongs, since when, and in what status.", phase: "Foundational" },
      { icon: Wallet, name: "Dues & contributions", desc: "Tracking payments and outstanding balances per member.", phase: "Foundational" },
      { icon: Calendar, name: "Events", desc: "Organising and communicating about gatherings, meetings and activities.", phase: "Planned" },
      { icon: HeartHandshake, name: "Communication", desc: "Reaching members as a group or individually, without a separate messaging tool.", phase: "Planned" },
    ],
  },
  {
    slug: "teeservice",
    name: "TeeService",
    category: "Field Service Management",
    status: "in-development",
    statusLabel: "In Development",
    tagline: "A shared record of who's doing which job, for which customer, instead of phone-call dispatch.",
    description:
      "TeeService is an early-direction product for repair, maintenance and installation businesses that currently schedule jobs by phone call and keep no shared record of what a technician actually did on site.",
    targetCustomer:
      "Service businesses with field technicians: repair, maintenance and installation trades, typically a handful to a few dozen technicians.",
    problem:
      "No shared job history means no way to know if a technician showed up, what they found, or whether the customer paid, until something goes wrong.",
    modules: [
      { icon: ClipboardList, name: "Job scheduling & dispatch", desc: "Assigning and tracking jobs against technicians and customers.", phase: "Foundational" },
      { icon: Wrench, name: "Work orders", desc: "What was done, what parts were used, and whether it's complete.", phase: "Foundational" },
      { icon: Users, name: "Customer & service history", desc: "One timeline per customer, not a filing cabinet of paper job sheets.", phase: "Planned" },
      { icon: Wallet, name: "Invoicing", desc: "Turning a completed job into an invoice without re-entering the details.", phase: "Planned" },
    ],
  },
  {
    slug: "teeschool",
    name: "TeeSchool",
    category: "School Management Information System",
    status: "in-development",
    statusLabel: "In Development",
    tagline: "Student records, attendance and fees in one system built for how a school actually runs.",
    description:
      "TeeSchool is an early-direction product for primary and secondary schools currently managing student records, attendance and fee tracking on paper or across disconnected spreadsheets.",
    targetCustomer:
      "Primary and secondary schools, though the specific segment (school size, region, private vs. public) is still being validated.",
    problem:
      "Paper records make it hard to answer simple questions quickly: who's behind on fees, who's been absent repeatedly, what a student's record actually says.",
    modules: [
      { icon: GraduationCap, name: "Student records", desc: "Enrolment, class assignment and academic history in one place.", phase: "Foundational" },
      { icon: ClipboardList, name: "Attendance", desc: "Daily attendance tracking without a paper register.", phase: "Foundational" },
      { icon: Wallet, name: "Fee tracking", desc: "Who's paid, who hasn't, and what's outstanding.", phase: "Planned" },
      { icon: HeartHandshake, name: "Parent communication", desc: "Reaching parents about attendance, fees or school updates.", phase: "Planned" },
    ],
    researchNote:
      "This is one of the most competitively crowded categories in our own research: several established school-management tools already operate in this market. We won't build this without first identifying a specific, real reason a school would switch from what it already uses.",
  },
  {
    slug: "teefleet",
    name: "TeeFleet",
    category: "Fleet and Transport Management",
    status: "in-development",
    statusLabel: "In Development",
    tagline: "Fleet operations and digital fare collection for transport operators and SACCOs.",
    description:
      "TeeFleet is an early-direction product for transport SACCOs, fleet operators and vehicle owners who currently reconcile fares and vehicle activity manually across multiple parties.",
    targetCustomer:
      "Transport SACCOs, fleet operators and individual matatu/bus owners, a genuinely different customer profile from our other products, with real multi-party settlement (driver, owner, SACCO) involved.",
    problem:
      "Fare collection and reconciliation across drivers, owners and a SACCO is a three-way accounting problem that's currently solved by trust and paper, not a shared system.",
    modules: [
      { icon: Bus, name: "Fleet operations", desc: "Vehicle, driver and trip records in one place.", phase: "Foundational" },
      { icon: Wallet, name: "Digital fare collection", desc: "Recording fares against a trip and a vehicle, built on licensed payment rails.", phase: "Planned" },
      { icon: ClipboardList, name: "Settlement & reconciliation", desc: "Splitting collected revenue between driver, owner and SACCO accurately.", phase: "Planned" },
    ],
    researchNote:
      "TeeFleet remains an approved product we intend to build and launch. Its settlement engine involves genuine regulatory questions (specifically around payment-service-provider licensing in Kenya) that we're resolving with qualified legal counsel before committing to its technical design, not treating as a reason to abandon it.",
  },
];

export const getProduct = (slug: string) => commercialProducts.find((p) => p.slug === slug);
