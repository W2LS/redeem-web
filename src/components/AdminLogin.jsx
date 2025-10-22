import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, Key, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const AdminLogin = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Hardcoded credentials for demonstration
    const ADMIN_USERNAME = 'admin';
    const ADMIN_PASSWORD = '123';

    setTimeout(() => {
      if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        toast({
          title: 'Login Berhasil!',
          description: 'Selamat datang, Admin!',
        });
        onLogin();
      } else {
        toast({
          title: 'Login Gagal!',
          description: 'Username atau password salah.',
          variant: 'destructive',
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md mx-auto"
      >
        <div className="maszdq-card p-8">
          <div className="text-center mb-8">
            <Key size={64} className="text-[#2ED1A2] mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Admin Login</h1>
            <p className="text-gray-400">Silakan masuk untuk mengelola panel.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <User size={16} /> Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username admin"
                className="w-full px-4 py-3 maszdq-input"
                disabled={isLoading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Key size={16} /> Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password admin"
                className="w-full px-4 py-3 maszdq-input"
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full maszdq-button py-3 text-lg"
            >
              {isLoading ? 'Memeriksa...' : 'Login'}
              {!isLoading && <LogIn className="ml-2" size={20} />}
            </Button>
          </form>
          <div className="mt-6 p-4 bg-gray-800 rounded-lg">
              <p className="text-sm text-gray-400 text-center">
                💡 Gunakan <strong>admin</strong> &amp; <strong>123</strong> untuk login.
              </p>
            </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;