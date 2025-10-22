import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from '@/components/ui/toaster';
import RedeemPage from '@/components/RedeemPage';
import AdminPanel from '@/components/AdminPanel';
import AdminLogin from '@/components/AdminLogin';
import { Shield, Gift, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

function App() {
  const [currentView, setCurrentView] = useState('redeem');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    const loggedInStatus = localStorage.getItem('maszdq_admin_logged_in');
    if (loggedInStatus === 'true') {
      setIsAdminLoggedIn(true);
    }
  }, []);

  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
    localStorage.setItem('maszdq_admin_logged_in', 'true');
    setCurrentView('admin');
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('maszdq_admin_logged_in');
    setCurrentView('redeem');
  };

  const showAdminView = () => {
    if (isAdminLoggedIn) {
      setCurrentView('admin');
    } else {
      setCurrentView('login');
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'redeem':
        return (
          <motion.div
            key="redeem"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3 }}
          >
            <RedeemPage />
          </motion.div>
        );
      case 'admin':
        return isAdminLoggedIn ? (
          <motion.div
            key="admin"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <AdminPanel onLogout={handleAdminLogout} />
          </motion.div>
        ) : (
          <motion.div
            key="login-redirect"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
             <AdminLogin onLogin={handleAdminLogin} />
          </motion.div>
        );
      case 'login':
         return (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <AdminLogin onLogin={handleAdminLogin} />
          </motion.div>
        );
      default:
        return <RedeemPage />;
    }
  };

  return (
    <>
      <Helmet>
        <title>MASZDQ - Redeem Code Voucher</title>
        <meta name="description" content="Redeem kode voucher dari toko top up LUMINAE dan dapatkan hadiah menarik!" />
        <meta property="og:title" content="LUMINAE - Redeem Code Voucher" />
        <meta property="og:description" content="Redeem kode voucher dari toko top up LUMINAE dan dapatkan hadiah menarik!" />
      </Helmet>
      
      <div className="min-h-screen maszdq-gradient">
        <nav className="p-4 flex justify-between items-center">
          <div className="maszdq-logo cursor-pointer" onClick={() => setCurrentView('redeem')}>MASZDQ</div>
          <div className="flex flex-wrap gap-4 justify-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentView('redeem')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                currentView === 'redeem' 
                  ? 'maszdq-button' 
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
            >
              <Gift size={20} />
              Redeem
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={showAdminView}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                currentView === 'admin' || currentView === 'login'
                  ? 'maszdq-button' 
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
            >
              <Shield size={20} />
              Admin
            </motion.button>
            {isAdminLoggedIn && (
               <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAdminLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                <LogOut size={20} />
                Logout
              </motion.button>
            )}
          </div>
        </nav>

        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>

        <Toaster />
      </div>
    </>
  );
}

export default App;