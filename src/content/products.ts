import type { LucideIcon } from "lucide-react";
import {
  Users, ShoppingCart, Boxes, Wallet, Truck, Building2,
  ClipboardList, Bus, Fuel, MapPin, Calculator, Receipt,
} from "lucide-react";

export type ProductStatus = "live";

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
    status: "live",
    statusLabel: "Live",
    tagline: "Customers, sales, stock and money: one connected system, not three disconnected tools.",
    description:
      "TeeFlow is a live, connected platform for businesses that used to stitch together a spreadsheet for customers, a standalone till for sales, and a separate (or no) system for stock: three sources of truth that routinely disagreed with each other.",
    targetCustomer:
      "Retail and wholesale SMEs, starting with businesses that sell repeatedly to known customers, often on credit terms, where tracking who owes what is a real, daily problem, not an edge case.",
    problem:
      "A sale recorded in one place, a customer relationship tracked in another, and stock counted by hand. Each gap is a place for money or inventory to quietly go missing.",
    modules: [
      { icon: Users, name: "CRM", desc: "Contacts, leads, pipelines and follow-up reminders.", phase: "Foundational" },
      { icon: ShoppingCart, name: "POS & Sales", desc: "Checkout, transactions and receipts, connected to the same customer and stock records.", phase: "Foundational" },
      { icon: Boxes, name: "Inventory", desc: "Stock levels and movements that update automatically when a sale happens, not a separate count to reconcile later.", phase: "Foundational" },
      { icon: Wallet, name: "Finance", desc: "Income, expenses and payment reconciliation, including credit-sale balance tracking.", phase: "Foundational" },
      { icon: Truck, name: "Procurement", desc: "Suppliers and purchase orders, for when stock replenishment needs its own workflow.", phase: "Foundational" },
      { icon: Building2, name: "Multi-branch", desc: "Consolidated visibility across locations.", phase: "Planned" },
    ],
    researchNote:
      "TeeFlow's direction is grounded in real Kenyan market research, not an assumption. We looked directly at Odoo, Vendly and several WhatsApp-first CRM tools already operating in this market before deciding what TeeFlow should and shouldn't try to be.",
  },
  {
    slug: "teefleet",
    name: "TeeFleet",
    category: "Fleet and Transport Management",
    status: "live",
    statusLabel: "Live",
    tagline: "Fleet operations, fare collection, owner/SACCO settlement, payroll and fuel fraud prevention for SACCOs and vehicle owners.",
    description:
      "TeeFleet is a live platform for transport SACCOs, fleet operators and individual vehicle owners who currently reconcile fares, fuel spend, payroll and vehicle activity manually across multiple parties.",
    targetCustomer:
      "Transport SACCOs, fleet operators and individual matatu/bus owners, a genuinely different customer profile from our other products, with real multi-party settlement (vehicle owner and SACCO, with drivers and conductors paid separately through payroll) involved.",
    problem:
      "Splitting fare revenue between a vehicle's owners and a SACCO, then actually paying it out, is an accounting and payments problem that's currently solved by trust and paper, not a shared system. Fuel spend is the same story: self-reported receipts with no independent check, a common source of fraud and leakage.",
    modules: [
      { icon: Bus, name: "Fleet operations & dispatch", desc: "Vehicle, driver and trip records, plus a live dispatch map that starts and ends trips automatically from GPS geofences.", phase: "Foundational" },
      { icon: Wallet, name: "Digital fare collection", desc: "Recording fares against a trip and a vehicle, built on licensed payment rails (M-Pesa, Airtel Money).", phase: "Foundational" },
      { icon: ClipboardList, name: "Owner & SACCO settlement", desc: "Splitting collected revenue by ownership share and paying it out automatically, by real M-Pesa/Airtel transfer or straight to the SACCO's books.", phase: "Foundational" },
      { icon: Fuel, name: "Fuel log & fraud flags", desc: "Per-vehicle fuel budgets and anomaly flags (cost spikes, over-budget spend, multiple fills a day, missing odometer readings) on every fuel entry.", phase: "Foundational" },
      { icon: MapPin, name: "GPS fuel cross-check", desc: "Trip-scoped GPS tracking compared against claimed odometer readings, flagging a mismatch only when there's enough location data to trust it.", phase: "Foundational" },
      { icon: Calculator, name: "Payroll & accounting", desc: "Kenya-compliant payroll (PAYE, NSSF, SHIF, Housing Levy) for drivers and conductors, with a real double-entry ledger posting automatically behind every fare, fuel entry and payout.", phase: "Foundational" },
      { icon: Receipt, name: "Online subscription billing", desc: "Pay TeeFleet's own invoice by card or mobile money through Pesapal.", phase: "Foundational" },
    ],
    researchNote:
      "TeeFleet is live, and SACCOs and vehicle owners can sign up and start using it today: fleet operations with live GPS dispatch, digital fare collection, owner/SACCO settlement with real mobile-money payouts, Kenya-compliant payroll and accounting, and fuel fraud prevention backed by GPS cross-checks, all built, tested and running.",
  },
];

export const getProduct = (slug: string) => commercialProducts.find((p) => p.slug === slug);
