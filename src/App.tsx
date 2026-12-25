import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Layout from "@/components/Layout";
import Index from "@/pages/Index";
import { CookieBanner } from "@/components/CookieBanner";
import NotFound from "@/pages/NotFound";
import ScrollToTop from "@/components/ScrollToTop";
import { adminRoutes } from "@/lib/adminRoutes";
import { clientPortalRoutes } from "@/lib/clientPortalRoutes";
import { isAdminHost, isClientHost, isProductionMarketingHost } from "@/lib/hostArchitecture";

// Every public page below Index is loaded on demand: a visitor landing on the homepage (the most
// common entry point) gets the smallest possible bundle, and the code for pages they never visit
// is never downloaded. Index and Layout stay static so the most common first paint has zero extra
// network round trip. See docs/seo/04-technical-seo-plan.md for the measured justification.
const About = lazy(() => import("@/pages/About"));
const Services = lazy(() => import("@/pages/Services"));
const ServiceDetail = lazy(() => import("@/pages/ServiceDetail"));
const Contact = lazy(() => import("@/pages/Contact"));
const StartProject = lazy(() => import("@/pages/StartProject"));
const BookConsultation = lazy(() => import("@/pages/BookConsultation"));
const Auth = lazy(() => import("@/pages/Auth"));
const ForgotPassword = lazy(() => import("@/pages/ForgotPassword"));
const ResetPassword = lazy(() => import("@/pages/ResetPassword"));
const Careers = lazy(() => import("@/pages/Careers"));
const CareerDetail = lazy(() => import("@/pages/CareerDetail"));
const Insights = lazy(() => import("@/pages/Insights"));
const InsightDetail = lazy(() => import("@/pages/InsightDetail"));
const PrivacyPolicy = lazy(() => import("@/pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("@/pages/TermsOfService"));
const CookiePolicy = lazy(() => import("@/pages/CookiePolicy"));
const TeeProof = lazy(() => import("@/pages/TeeProof"));
const TeeDesk = lazy(() => import("@/pages/TeeDesk"));
const TeeFlow = lazy(() => import("@/pages/products/TeeFlow"));
const TeeFleet = lazy(() => import("@/pages/products/TeeFleet"));
const Accessibility = lazy(() => import("@/pages/Accessibility"));
const Products = lazy(() => import("@/pages/Products"));
const PrototypeToProduction = lazy(() => import("@/pages/PrototypeToProduction"));
const TeeCapture = lazy(() => import("@/pages/TeeCapture"));
const AccountDeletion = lazy(() => import("@/pages/AccountDeletion"));
const TraceBatch = lazy(() => import("@/pages/TraceBatch"));
const VerifyBatch = lazy(() => import("@/pages/VerifyBatch"));
const ApiDocs = lazy(() => import("@/pages/ApiDocs"));

// Portal and admin are only needed after sign-in: load them on demand to keep the public bundle small.
const PortalLayout = lazy(() => import("@/components/portal/PortalLayout"));
const Dashboard = lazy(() => import("@/pages/portal/Dashboard"));
const Projects = lazy(() => import("@/pages/portal/Projects"));
const ProjectDetail = lazy(() => import("@/pages/portal/ProjectDetail"));
const Files = lazy(() => import("@/pages/portal/Files"));
const Messages = lazy(() => import("@/pages/portal/Messages"));
const Invoices = lazy(() => import("@/pages/portal/Invoices"));
const PortalSettings = lazy(() => import("@/pages/portal/PortalSettings"));
const AdminLayout = lazy(() => import("@/components/admin/AdminLayout"));
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const Leads = lazy(() => import("@/pages/admin/Leads"));
const AdminWaitlist = lazy(() => import("@/pages/admin/AdminWaitlist"));
const Consultations = lazy(() => import("@/pages/admin/Consultations"));
const AdminProjects = lazy(() => import("@/pages/admin/AdminProjects"));
const AdminProjectDetail = lazy(() => import("@/pages/admin/AdminProjectDetail"));
const AdminTasks = lazy(() => import("@/pages/admin/AdminTasks"));
const AdminMilestones = lazy(() => import("@/pages/admin/AdminMilestones"));
const AdminUsers = lazy(() => import("@/pages/admin/AdminUsers"));
const AdminInvoices = lazy(() => import("@/pages/admin/AdminInvoices"));
const AdminBlog = lazy(() => import("@/pages/admin/AdminBlog"));
const AdminCareers = lazy(() => import("@/pages/admin/AdminCareers"));
const AdminContacts = lazy(() => import("@/pages/admin/AdminContacts"));
const AdminProposals = lazy(() => import("@/pages/admin/AdminProposals"));
const AdminMeetingNotes = lazy(() => import("@/pages/admin/AdminMeetingNotes"));
const Proposals = lazy(() => import("@/pages/portal/Proposals"));
const MeetingNotes = lazy(() => import("@/pages/portal/MeetingNotes"));
const AuditLogs = lazy(() => import("@/pages/admin/AuditLogs"));
const AdminSettings = lazy(() => import("@/pages/admin/AdminSettings"));
const AdminMessages = lazy(() => import("@/pages/admin/AdminMessages"));
const AdminKanban = lazy(() => import("@/pages/admin/AdminKanban"));
const ActivityFeed = lazy(() => import("@/pages/portal/ActivityFeed"));
const ProjectTimeline = lazy(() => import("@/pages/portal/ProjectTimeline"));
const Deliverables = lazy(() => import("@/pages/portal/Deliverables"));
const SupportTickets = lazy(() => import("@/pages/portal/SupportTickets"));
const AdminDeliverables = lazy(() => import("@/pages/admin/AdminDeliverables"));
const AdminSupportTickets = lazy(() => import("@/pages/admin/AdminSupportTickets"));
const AdminTimeTracking = lazy(() => import("@/pages/admin/AdminTimeTracking"));
const AdminRoleActivity = lazy(() => import("@/pages/admin/AdminRoleActivity"));
const AdminReports = lazy(() => import("@/pages/admin/AdminReports"));
const ApiKeys = lazy(() => import("@/pages/portal/ApiKeys"));

const RouteFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="animate-pulse-glow text-primary text-lg">Loading...</div>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 2,
      refetchOnWindowFocus: true,
    },
  },
});

// The Admin Portal's own routes, used both on its dedicated subdomain and (prefixed with /admin,
// local dev/preview only) inside the shared tree below - adminRoutes already resolves each path
// for whichever host is current, and a pathless wrapping <Route> (as below) accepts absolute
// child paths directly, the same way the public-page routes elsewhere in this file nest under
// the pathless <Route element={<Layout />}>.
function adminPortalRoutes() {
  return (
    <Route element={<AdminLayout />}>
      <Route path={adminRoutes.dashboard} element={<AdminDashboard />} />
      <Route path={adminRoutes.leads} element={<Leads />} />
      <Route path={adminRoutes.consultations} element={<Consultations />} />
      <Route path={adminRoutes.contacts} element={<AdminContacts />} />
      <Route path={adminRoutes.waitlist} element={<AdminWaitlist />} />
      <Route path={adminRoutes.proposals} element={<AdminProposals />} />
      <Route path={adminRoutes.projects} element={<AdminProjects />} />
      <Route path={adminRoutes.projectDetail(":id")} element={<AdminProjectDetail />} />
      <Route path={adminRoutes.tasks} element={<AdminTasks />} />
      <Route path={adminRoutes.kanban} element={<AdminKanban />} />
      <Route path={adminRoutes.milestones} element={<AdminMilestones />} />
      <Route path={adminRoutes.deliverables} element={<AdminDeliverables />} />
      <Route path={adminRoutes.messages} element={<AdminMessages />} />
      <Route path={adminRoutes.supportTickets} element={<AdminSupportTickets />} />
      <Route path={adminRoutes.timeTracking} element={<AdminTimeTracking />} />
      <Route path={adminRoutes.roleActivity} element={<AdminRoleActivity />} />
      <Route path={adminRoutes.reports} element={<AdminReports />} />
      <Route path={adminRoutes.users} element={<AdminUsers />} />
      <Route path={adminRoutes.invoices} element={<AdminInvoices />} />
      <Route path={adminRoutes.meetingNotes} element={<AdminMeetingNotes />} />
      <Route path={adminRoutes.blog} element={<AdminBlog />} />
      <Route path={adminRoutes.careers} element={<AdminCareers />} />
      <Route path={adminRoutes.auditLogs} element={<AuditLogs />} />
      <Route path={adminRoutes.settings} element={<AdminSettings />} />
    </Route>
  );
}

// The Client Portal's own routes, used both on its dedicated subdomain and (prefixed with
// /client-portal, local dev/preview only) inside the shared tree below - same pathless-layout
// pattern as adminPortalRoutes() above.
function clientPortalPortalRoutes() {
  return (
    <Route element={<PortalLayout />}>
      <Route path={clientPortalRoutes.dashboard} element={<Dashboard />} />
      <Route path={clientPortalRoutes.projects} element={<Projects />} />
      <Route path={clientPortalRoutes.projectDetail(":id")} element={<ProjectDetail />} />
      <Route path={clientPortalRoutes.timeline} element={<ProjectTimeline />} />
      <Route path={clientPortalRoutes.activity} element={<ActivityFeed />} />
      <Route path={clientPortalRoutes.deliverables} element={<Deliverables />} />
      <Route path={clientPortalRoutes.support} element={<SupportTickets />} />
      <Route path={clientPortalRoutes.files} element={<Files />} />
      <Route path={clientPortalRoutes.messages} element={<Messages />} />
      <Route path={clientPortalRoutes.invoices} element={<Invoices />} />
      <Route path={clientPortalRoutes.proposals} element={<Proposals />} />
      <Route path={clientPortalRoutes.meetingNotes} element={<MeetingNotes />} />
      <Route path={clientPortalRoutes.apiKeys} element={<ApiKeys />} />
      <Route path={clientPortalRoutes.settings} element={<PortalSettings />} />
    </Route>
  );
}

const App = () => {
  // admin.teevexa.com mounts nothing but the Admin Portal and the auth pages it needs to log
  // in directly on this origin (Supabase sessions are localStorage-scoped, so a session on
  // teevexa.com does not carry over here) - the marketing site and client portal don't exist
  // on this host at all.
  if (isAdminHost) {
    return (
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <ScrollToTop />
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  {adminPortalRoutes()}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </HelmetProvider>
    );
  }

  // client.teevexa.com mounts nothing but the Client Portal and the auth pages it needs - same
  // reasoning as the admin host above.
  if (isClientHost) {
    return (
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <ScrollToTop />
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  {clientPortalPortalRoutes()}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </HelmetProvider>
    );
  }

  return (
  <HelmetProvider>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <CookieBanner />
        <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Public pages */}
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/careers/:slug" element={<CareerDetail />} />

            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<InsightDetail />} />
            <Route path="/teeproof" element={<TeeProof />} />
            <Route path="/teedesk" element={<TeeDesk />} />
            <Route path="/products/teeflow" element={<TeeFlow />} />
            <Route path="/products/teefleet" element={<TeeFleet />} />
            <Route path="/accessibility" element={<Accessibility />} />
            <Route path="/products" element={<Products />} />
            <Route path="/prototype-to-production" element={<PrototypeToProduction />} />
            {/* Retired product URLs: keep old inbound links working */}
            <Route path="/teevexa-desk" element={<Navigate to="/teedesk" replace />} />
            <Route path="/teevexa-base" element={<Navigate to="/" replace />} />
            <Route path="/teecapture" element={<TeeCapture />} />
            <Route path="/api-docs" element={<ApiDocs />} />
            <Route path="/start-project" element={<StartProject />} />
            <Route path="/book-consultation" element={<BookConsultation />} />
            <Route path="/legal/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/legal/terms-of-service" element={<TermsOfService />} />
            <Route path="/legal/cookies" element={<CookiePolicy />} />
            <Route path="/account/delete" element={<AccountDeletion />} />
          <Route path="/verify" element={<VerifyBatch />} />
          <Route path="/trace/:batchId" element={<TraceBatch />} />
          </Route>

          {/* Auth */}
          <Route path="/auth" element={<Auth />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Client Portal and Admin Portal: on the production marketing host they live at their
             own dedicated subdomains (client.teevexa.com / admin.teevexa.com) and don't exist
             here at all - no redirect, these paths simply fall through to NotFound there. Local
             dev and Vercel previews have no separate subdomains, so they keep serving both
             directly, prefixed, unaffected. */}
          {!isProductionMarketingHost && (
            <>
              {clientPortalPortalRoutes()}
              {adminPortalRoutes()}
            </>
          )}

          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </HelmetProvider>
  );
};

export default App;
