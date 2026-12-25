import { Outlet, Link, useLocation, Navigate } from "react-router-dom";
import { ArrowUpLeft } from "lucide-react";
import LogoIcon from "@/components/LogoIcon";
import { useAuth, AppRole, isTeamRole } from "@/hooks/useAuth";
import { adminRoutes } from "@/lib/adminRoutes";
import { clientPortalRoutes } from "@/lib/clientPortalRoutes";
import { isAdminHost, marketingSiteHref, CLIENT_ORIGIN } from "@/lib/hostArchitecture";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import NotificationCenter from "@/components/NotificationCenter";
import {
  LayoutDashboard, Users, FolderKanban, Milestone, Receipt, MessageSquare,
  FileText, Briefcase, Clock, ScrollText, Settings, LogOut, Menu, X,
  Target, CalendarDays, ListTodo, Columns3, FileCheck, LifeBuoy, ClipboardList, NotebookText, UserPlus,
} from "lucide-react";

const navSections = [
  { label: "Overview", items: [
    { path: adminRoutes.dashboard, label: "Dashboard", icon: LayoutDashboard },
  ], roles: ["super_admin", "admin", "project_manager", "developer"] as AppRole[] },
  { label: "Business", items: [
    { path: adminRoutes.leads, label: "Leads", icon: Target },
    { path: adminRoutes.consultations, label: "Consultations", icon: CalendarDays },
    { path: adminRoutes.contacts, label: "Contact Messages", icon: MessageSquare },
    { path: adminRoutes.proposals, label: "Proposals & Quotes", icon: ClipboardList },
    { path: adminRoutes.waitlist, label: "Product Waitlists", icon: UserPlus },
  ], roles: ["super_admin", "admin", "project_manager"] as AppRole[] },
  { label: "Projects", items: [
    { path: adminRoutes.projects, label: "Projects", icon: FolderKanban },
    { path: adminRoutes.tasks, label: "Tasks", icon: ListTodo },
    { path: adminRoutes.kanban, label: "Kanban Board", icon: Columns3 },
    { path: adminRoutes.milestones, label: "Milestones", icon: Milestone },
    { path: adminRoutes.deliverables, label: "Deliverables", icon: FileCheck },
    { path: adminRoutes.timeTracking, label: "Time Tracking", icon: Clock },
    { path: adminRoutes.messages, label: "Messages", icon: MessageSquare },
    { path: adminRoutes.meetingNotes, label: "Meeting Notes", icon: NotebookText },
    { path: adminRoutes.supportTickets, label: "Support Tickets", icon: LifeBuoy },
  ], roles: ["super_admin", "admin", "project_manager", "developer"] as AppRole[] },
  { label: "People", items: [
    { path: adminRoutes.users, label: "Users", icon: Users },
    { path: adminRoutes.roleActivity, label: "Team Activity", icon: Users },
  ], roles: ["super_admin", "admin", "project_manager"] as AppRole[] },
  { label: "Finance", items: [
    { path: adminRoutes.invoices, label: "Invoices", icon: Receipt },
    { path: adminRoutes.reports, label: "Reports", icon: FileText },
  ], roles: ["super_admin", "admin"] as AppRole[] },
  { label: "Content", items: [
    { path: adminRoutes.blog, label: "Blog / Insights", icon: FileText },
    { path: adminRoutes.careers, label: "Careers", icon: Briefcase },
  ], roles: ["super_admin", "admin"] as AppRole[] },
  { label: "System", items: [
    { path: adminRoutes.auditLogs, label: "Audit Logs", icon: ScrollText },
    { path: adminRoutes.settings, label: "Settings", icon: Settings },
  ], roles: ["super_admin", "admin"] as AppRole[] },
];

const AdminLayout = () => {
  const location = useLocation();
  const { user, role, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Non-staff (clients, field agents, trace clients) never see the admin shell. On the
  // admin host there is no client portal to send them to internally, so that case leaves
  // the SPA entirely (a redirect, not a route) rather than hitting a path that doesn't exist there.
  const isNonStaffOnAdminHost = isAdminHost && !loading && !!user && (!role || !isTeamRole(role));

  useEffect(() => {
    if (isNonStaffOnAdminHost) window.location.replace(`${CLIENT_ORIGIN}/`);
  }, [isNonStaffOnAdminHost]);

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = marketingSiteHref;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse-glow text-primary text-lg">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`/auth?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />;
  }

  if (!role || !isTeamRole(role)) {
    if (isAdminHost) return null; // the effect above is already sending them away
    return <Navigate to={clientPortalRoutes.dashboard} replace />;
  }

  const filteredSections = navSections.filter((section) =>
    section.roles.includes(role)
  );

  // Route-level gating: the sidebar hides sections, but URLs must be enforced too.
  const allowedPaths = filteredSections.flatMap((s) => s.items.map((i) => i.path));
  const matchesPath = (base: string) => {
    if (base !== adminRoutes.dashboard) return location.pathname === base || location.pathname.startsWith(base + "/");
    return location.pathname === adminRoutes.dashboard || (adminRoutes.dashboard !== "/" && location.pathname === `${adminRoutes.dashboard}/`);
  };
  const routeAllowed = allowedPaths.some(matchesPath);
  const knownPaths = navSections.flatMap((s) => s.items.map((i) => i.path));
  const routeIsRestricted = knownPaths.some(matchesPath) && !routeAllowed;
  if (routeIsRestricted) {
    return <Navigate to={adminRoutes.dashboard} replace />;
  }

  return (
    <div className="min-h-screen flex bg-background">
      <button onClick={() => setSidebarOpen(!sidebarOpen)} aria-label={sidebarOpen ? "Close menu" : "Open menu"} aria-expanded={sidebarOpen} className="lg:hidden fixed top-4 left-4 z-50 bg-card border border-border shadow-sm rounded-lg p-2">
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-sidebar-background border-r border-sidebar-border transition-transform lg:translate-x-0 overflow-auto ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col h-full p-4">
          <a href={marketingSiteHref} className="flex items-center gap-2 mb-6 mt-2">
            <LogoIcon className="h-8 w-8" />
            <span className="font-display font-bold text-lg gradient-text">TEEVEXA ADMIN</span>
          </a>

          <nav className="flex-1 space-y-4">
            {filteredSections.map((section) => (
              <div key={section.label}>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground px-3 mb-1">{section.label}</p>
                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const active = matchesPath(item.path);
                    return (
                      <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${active ? "bg-sidebar-accent text-sidebar-primary font-medium" : "text-sidebar-foreground hover:bg-sidebar-accent/50"}`}>
                        <item.icon size={16} />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="border-t border-sidebar-border pt-4 space-y-1">
            <p className="text-xs text-muted-foreground truncate px-3">{user.email}</p>
            <p className="text-[10px] text-muted-foreground/60 px-3 capitalize mb-2">{role.replace("_","")}</p>
            <a
              href={marketingSiteHref}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50 transition-colors"
            >
              <ArrowUpLeft size={16} />
              Back to website
            </a>
            <Button variant="ghost" size="sm" onClick={logout} className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
              <LogOut size={16} /> Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <main className="flex-1 overflow-auto">
        <div className="flex justify-end px-6 pt-4 lg:px-8">
          <NotificationCenter appTitle="Admin Portal | Teevexa" />
        </div>
        <div className="p-6 lg:p-8 pt-2 max-w-7xl mx-auto"><Outlet /></div>
      </main>
    </div>
  );
};

export default AdminLayout;
