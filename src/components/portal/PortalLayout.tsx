import { useState } from "react";
import { Outlet, Link, useLocation, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { clientPortalRoutes } from "@/lib/clientPortalRoutes";
import { marketingSiteHref } from "@/lib/hostArchitecture";
import { LayoutDashboard, FolderKanban, FolderOpen, MessageSquare, Receipt, Settings, LogOut, Menu, X, Activity, CalendarDays, FileCheck, LifeBuoy, ArrowUpLeft, ClipboardList, NotebookText, KeyRound, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import NotificationCenter from "@/components/NotificationCenter";
import PlayStoreButton from "@/components/PlayStoreButton";
import { FIELD_PLAY_URL } from "@/lib/links";
import LogoIcon from "@/components/LogoIcon";

const navItems = [
  { path: clientPortalRoutes.dashboard, label: "Dashboard", icon: LayoutDashboard },
  { path: clientPortalRoutes.proposals, label: "Proposals", icon: ClipboardList },
  { path: clientPortalRoutes.projects, label: "My Projects", icon: FolderKanban },
  { path: clientPortalRoutes.timeline, label: "Timeline", icon: CalendarDays },
  { path: clientPortalRoutes.activity, label: "Activity", icon: Activity },
  { path: clientPortalRoutes.deliverables, label: "Deliverables", icon: FileCheck },
  { path: clientPortalRoutes.files, label: "Files", icon: FolderOpen },
  { path: clientPortalRoutes.messages, label: "Messages", icon: MessageSquare },
  { path: clientPortalRoutes.meetingNotes, label: "Meeting Notes", icon: NotebookText },
  { path: clientPortalRoutes.invoices, label: "Invoices", icon: Receipt },
  { path: clientPortalRoutes.support, label: "Support", icon: LifeBuoy },
  { path: clientPortalRoutes.apiKeys, label: "API Keys", icon: KeyRound },
  { path: clientPortalRoutes.settings, label: "Settings", icon: Settings },
];

const PortalLayout = () => {
  const location = useLocation();
  const { user, role, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = marketingSiteHref;
  };

  // Field agents work in the mobile app; the web portal has nothing for them.
  if (role === "field_agent") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="bg-card border border-border shadow-sm rounded-lg p-8 max-w-md text-center space-y-4">
          <Smartphone className="mx-auto text-primary" size={36} />
          <h1 className="font-display font-bold text-2xl">Use the TeeCapture app</h1>
          <p className="text-sm text-muted-foreground">Your account is for field work, which happens in the mobile app. The client portal on the website isn't needed for it.</p>
          <div className="flex justify-center"><PlayStoreButton href={FIELD_PLAY_URL} app="TeeCapture" /></div>
          <Button variant="ghost" size="sm" onClick={logout}>Sign out</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-background">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label={sidebarOpen ? "Close menu" : "Open menu"}
        aria-expanded={sidebarOpen}
        className="lg:hidden fixed top-4 left-4 z-50 bg-card border border-border shadow-sm rounded-lg p-2"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-sidebar-background border-r border-sidebar-border transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col h-full p-4">
          {/* Workspace identity */}
          <div className="mb-8 mt-2">
            <div className="flex items-center gap-2.5 mb-2">
              <LogoIcon className="h-8 w-8" />
              <span className="font-display font-bold text-lg gradient-text tracking-tight">TEEVEXA</span>
            </div>
            <div className="ml-0.5 flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary/70" />
              <span className="text-[11px] font-medium text-muted-foreground tracking-wide uppercase">Project Workspace</span>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            {navItems.map((item) => {
              const active =
                item.path === clientPortalRoutes.dashboard
                  ? location.pathname === clientPortalRoutes.dashboard || (clientPortalRoutes.dashboard !== "/" && location.pathname === `${clientPortalRoutes.dashboard}/`)
                  : location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    active
                      ? "bg-sidebar-accent text-sidebar-primary font-medium"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-sidebar-border pt-4 space-y-1">
            <p className="text-xs text-muted-foreground truncate px-3 mb-2">{user.email}</p>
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

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <main className="flex-1 overflow-auto">
        <div className="flex justify-end px-6 pt-4 lg:px-8">
          <NotificationCenter appTitle="Client Portal | Teevexa" />
        </div>
        <div className="p-6 lg:p-8 pt-2 max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default PortalLayout;
