import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider } from '@/lib/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import { LanguageProvider } from '@/lib/LanguageContext';
import { ThemeProvider } from '@/lib/ThemeContext';

// Admin (CMS)
import AdminGate from '@/components/admin/AdminGate';
import AdminLayout from '@/components/admin/AdminLayout';
import Dashboard from '@/components/admin/Dashboard';
import Appearance from '@/components/admin/Appearance';
import CollectionEditor from '@/components/admin/CollectionEditor';

const AppRoutes = () => (
  <Routes>
    {/* Public portfolio — anonymous, reads content from the database. */}
    <Route path="/" element={<Home />} />

    {/* Admin panel — requires an authenticated Base44 user with the admin role. */}
    <Route path="/admin" element={<AdminGate />}>
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="appearance" element={<Appearance />} />
        <Route path=":collection" element={<CollectionEditor />} />
      </Route>
    </Route>

    <Route path="*" element={<PageNotFound />} />
  </Routes>
);

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <QueryClientProvider client={queryClientInstance}>
            <Router>
              <ScrollToTop />
              <AppRoutes />
            </Router>
            <Toaster />
          </QueryClientProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
