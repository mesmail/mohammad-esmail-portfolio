import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider } from '@/lib/AuthContext';
import { TenantProvider, useTenant } from '@/lib/TenantContext';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Landing from './pages/Landing';
import Onboarding from './pages/Onboarding';
import TenantMissing from './pages/TenantMissing';
import { LanguageProvider } from '@/lib/LanguageContext';
import { ThemeProvider } from '@/lib/ThemeContext';

// Admin (CMS)
import AdminGate from '@/components/admin/AdminGate';
import AdminLayout from '@/components/admin/AdminLayout';
import Dashboard from '@/components/admin/Dashboard';
import Appearance from '@/components/admin/Appearance';
import Billing from '@/components/admin/Billing';
import CollectionEditor from '@/components/admin/CollectionEditor';

const Spinner = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-ink">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-hairline border-t-aqua" />
  </div>
);

const AdminRoutes = () => (
  <Route path="/admin" element={<AdminGate />}>
    <Route element={<AdminLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="appearance" element={<Appearance />} />
      <Route path="billing" element={<Billing />} />
      <Route path=":collection" element={<CollectionEditor />} />
    </Route>
  </Route>
);

// A single portfolio site (personal, or one tenant): public page + admin.
const SiteRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    {AdminRoutes()}
    <Route path="*" element={<PageNotFound />} />
  </Routes>
);

// Multi-tenant marketing host: landing + onboarding.
const RootRoutes = () => (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/get-started" element={<Onboarding />} />
    <Route path="*" element={<Landing />} />
  </Routes>
);

const AppRoutes = () => {
  const tenant = useTenant();
  switch (tenant.status) {
    case 'loading':
      return <Spinner />;
    case 'root':
      return <RootRoutes />;
    case 'missing':
      // Unknown subdomain: public page falls back to a setup prompt, but /admin
      // still works so the owner can claim/create this site.
      return (
        <Routes>
          {AdminRoutes()}
          <Route path="*" element={<TenantMissing />} />
        </Routes>
      );
    case 'found':
    case 'single':
    default:
      return <SiteRoutes />;
  }
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <QueryClientProvider client={queryClientInstance}>
            <TenantProvider>
              <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
                <ScrollToTop />
                <AppRoutes />
              </Router>
            </TenantProvider>
            <Toaster />
          </QueryClientProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
