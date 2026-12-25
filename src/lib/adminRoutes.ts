// Frontend route paths for the Admin Portal. On its own subdomain
// (admin.teevexa.com) the host itself already says "admin", so these are
// unprefixed there. Anywhere the Admin Portal still shares a host with the
// marketing site - local dev, Vercel previews - they keep the /admin prefix
// so they don't collide with public routes of the same name (e.g. public
// "careers" vs admin "careers"). See App.tsx for how each host renders these.
// hostPath() keys off any production host, not just admin.teevexa.com, so a
// link built here resolves correctly even when authored from elsewhere in
// production (e.g. a client-facing notification written from the admin side).
import { hostPath, isProductionDeployment, ADMIN_ORIGIN } from "./hostArchitecture";

export const adminRoutes = {
  dashboard: hostPath("/", "/admin"),
  leads: hostPath("/leads", "/admin/leads"),
  consultations: hostPath("/consultations", "/admin/consultations"),
  contacts: hostPath("/contacts", "/admin/contacts"),
  waitlist: hostPath("/waitlist", "/admin/waitlist"),
  proposals: hostPath("/proposals", "/admin/proposals"),
  projects: hostPath("/projects", "/admin/projects"),
  projectDetail: (id: string) => hostPath(`/projects/${id}`, `/admin/projects/${id}`),
  tasks: hostPath("/tasks", "/admin/tasks"),
  kanban: hostPath("/kanban", "/admin/kanban"),
  milestones: hostPath("/milestones", "/admin/milestones"),
  deliverables: hostPath("/deliverables", "/admin/deliverables"),
  messages: hostPath("/messages", "/admin/messages"),
  supportTickets: hostPath("/support-tickets", "/admin/support-tickets"),
  timeTracking: hostPath("/time-tracking", "/admin/time-tracking"),
  roleActivity: hostPath("/role-activity", "/admin/role-activity"),
  reports: hostPath("/reports", "/admin/reports"),
  users: hostPath("/users", "/admin/users"),
  invoices: hostPath("/invoices", "/admin/invoices"),
  meetingNotes: hostPath("/meeting-notes", "/admin/meeting-notes"),
  blog: hostPath("/blog", "/admin/blog"),
  careers: hostPath("/careers", "/admin/careers"),
  auditLogs: hostPath("/audit-logs", "/admin/audit-logs"),
  settings: hostPath("/settings", "/admin/settings"),
};

/** Link target for "go to the Admin Portal" from the public site - external in production, internal (and unaffected) on a shared origin (local dev, Vercel previews). */
export const adminPortalHref = isProductionDeployment ? ADMIN_ORIGIN : "/admin";
