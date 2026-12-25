// Frontend route paths for the Client Portal. On its own subdomain
// (client.teevexa.com) the host itself already says "client", so these are
// unprefixed there. Anywhere the Client Portal still shares a host with the
// marketing site - local dev, Vercel previews - they keep the /client-portal
// prefix. See App.tsx for how each host renders these.
// hostPath() keys off any production host, not just client.teevexa.com, so a
// link built here resolves correctly even when authored from elsewhere in
// production (e.g. a client-facing notification link written from the admin side -
// see AdminDeliverables.tsx, AdminInvoices.tsx, Leads.tsx).
import { hostPath, isProductionDeployment, CLIENT_ORIGIN } from "./hostArchitecture";

export const clientPortalRoutes = {
  dashboard: hostPath("/", "/client-portal"),
  projects: hostPath("/projects", "/client-portal/projects"),
  projectDetail: (id: string) => hostPath(`/projects/${id}`, `/client-portal/projects/${id}`),
  timeline: hostPath("/timeline", "/client-portal/timeline"),
  activity: hostPath("/activity", "/client-portal/activity"),
  deliverables: hostPath("/deliverables", "/client-portal/deliverables"),
  support: hostPath("/support", "/client-portal/support"),
  files: hostPath("/files", "/client-portal/files"),
  messages: hostPath("/messages", "/client-portal/messages"),
  invoices: hostPath("/invoices", "/client-portal/invoices"),
  proposals: hostPath("/proposals", "/client-portal/proposals"),
  meetingNotes: hostPath("/meeting-notes", "/client-portal/meeting-notes"),
  apiKeys: hostPath("/api-keys", "/client-portal/api-keys"),
  settings: hostPath("/settings", "/client-portal/settings"),
};

/** Link target for "go to the Client Portal" from the public site - external in production, internal (and unaffected) on a shared origin (local dev, Vercel previews). */
export const clientPortalHref = isProductionDeployment ? CLIENT_ORIGIN : "/client-portal";

/** Origin prefix for a plain <a href> built from clientPortalRoutes on a page that isn't
 * itself part of the Client Portal (e.g. the public API docs linking to the API keys page) -
 * "" on a shared origin, where the path alone is already correct and same-origin. */
export const clientPortalOrigin = isProductionDeployment ? CLIENT_ORIGIN : "";
