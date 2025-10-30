import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { Home } from './pages/Home';
import { CertificateView } from './pages/CertificateView';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';
import { PaymentStatus } from './pages/PaymentStatus';

type AppView = 'home' | 'certificate' | 'admin-login' | 'admin-dashboard';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedCertificate, setSelectedCertificate] = useState<string>('');
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname.startsWith('/payment-status')) {
    return <PaymentStatus />;
  }

  const handleCertificateFound = (certificateNumber: string) => {
    setSelectedCertificate(certificateNumber);
    setCurrentView('certificate');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedCertificate('');
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleAdminClick = () => {
    if (isAuthenticated) {
      setCurrentView('admin-dashboard');
    } else {
      setCurrentView('admin-login');
    }
  };

  if (isAuthenticated && currentView !== 'admin-dashboard') {
    setCurrentView('admin-dashboard');
  }

  if (!isAuthenticated && currentView === 'admin-dashboard') {
    setCurrentView('admin-login');
  }

  return (
    <>
      {currentView === 'home' && (
        <Home onCertificateFound={handleCertificateFound} onAdminClick={handleAdminClick} />
      )}

      {currentView === 'certificate' && (
        <CertificateView certificateNumber={selectedCertificate} onBack={handleBackToHome} />
      )}

      {currentView === 'admin-login' && <AdminLogin onBackToSite={handleBackToHome} />}

      {currentView === 'admin-dashboard' && <AdminDashboard onBackToSite={handleBackToHome} />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Toaster richColors position="top-right" closeButton />
          <AppContent />
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
