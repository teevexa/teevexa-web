import type { LucideIcon } from "lucide-react";
import {
  Users, ShoppingCart, Boxes, Wallet, Truck, Building2,
  ClipboardList, Bus,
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
