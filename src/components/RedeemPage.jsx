import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const RedeemPage = () => {
  const [redeemCode, setRedeemCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [redeemResult, setRedeemResult] = useState(null);

  // Mock data untuk demo - nanti bisa diganti dengan database
  const mockCodes = JSON.parse(localStorage.getItem('maszdq_codes') || JSON.stringify([
    { code: 'MASZ-123', reward: '5 Diamond', image: 'diamond-5', isUsed: false },
    { code: 'MASZ-456', reward: '20 Diamond', image: 'diamond-20', isUsed: false },
    { code: 'MASZ-789', reward: '50 Diamond', image: 'diamond-50', isUsed: false },
    { code: 'MASZ-999', reward: '100 Diamond', image: 'diamond-100', isUsed: true },
  ]));

  const handleRedeem = async () => {
    if (!redeemCode.trim()) {
      toast({
        title: "Error",
        description: "Silakan masukkan kode redeem!",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulasi loading
    await new Promise(resolve => setTimeout(resolve, 1500));

    const foundCode = mockCodes.find(code => code.code.toLowerCase() === redeemCode.toLowerCase());

    if (!foundCode) {
      setRedeemResult({
        success: false,
        message: "Kode tidak valid atau tidak ditemukan!"
      });
      toast({
        title: "Kode Tidak Valid",
        description: "Kode yang Anda masukkan tidak ditemukan!",
        variant: "destructive",
      });
    } else if (foundCode.isUsed) {
      setRedeemResult({
        success: false,
        message: "Kode sudah tidak berlaku / sudah dipakai!"
      });
      toast({
        title: "Kode Sudah Digunakan",
        description: "Kode ini sudah pernah digunakan sebelumnya!",
        variant: "destructive",
      });
    } else {
      // Mark code as used
      foundCode.isUsed = true;
      localStorage.setItem('maszdq_codes', JSON.stringify(mockCodes));
      
      // Add to redeem history
      const history = JSON.parse(localStorage.getItem('maszdq_history') || '[]');
      history.push({
        code: foundCode.code,
        reward: foundCode.reward,
        redeemedAt: new Date().toISOString(),
        userInfo: 'Guest User'
      });
      localStorage.setItem('maszdq_history', JSON.stringify(history));

      setRedeemResult({
        success: true,
        reward: foundCode.reward,
        image: foundCode.image
      });
      
      toast({
        title: "Selamat! 🎉",
        description: `Anda mendapatkan ${foundCode.reward}!`,
      });
    }

    setIsLoading(false);
  };

  const resetRedeem = () => {
    setRedeemCode('');
    setRedeemResult(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md mx-auto"
      >
        {!redeemResult ? (
          <div className="maszdq-card p-8">
            <div className="text-center mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="inline-block mb-4"
              >
                <Gift size={64} className="text-[#2ED1A2]" />
              </motion.div>
              <h1 className="text-3xl font-bold mb-2">Redeem Voucher</h1>
              <p className="text-gray-400">Masukkan kode voucher untuk mendapatkan hadiah</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Kode Redeem</label>
                <input
                  type="text"
                  value={redeemCode}
                  onChange={(e) => setRedeemCode(e.target.value.toUpperCase())}
                  placeholder="Masukkan kode redeem..."
                  className="w-full px-4 py-3 maszdq-input"
                  disabled={isLoading}
                />
              </div>

              <Button
                onClick={handleRedeem}
                disabled={isLoading}
                className="w-full maszdq-button py-3 text-lg"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="mr-2"
                  >
                    <Sparkles size={20} />
                  </motion.div>
                ) : null}
                {isLoading ? 'Memproses...' : 'Redeem Sekarang'}
              </Button>
            </div>

            <div className="mt-6 p-4 bg-gray-800 rounded-lg">
              <p className="text-sm text-gray-400 text-center">
                💡 Contoh kode untuk testing: MASZ-123-XXX-XXX, MASZ-456-XXX-XXX
              </p>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {redeemResult.success ? (
              <div className="reward-card">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="mb-6"
                >
                  <img  
                    alt={`Hadiah ${redeemResult.reward}`}
                    className="w-32 h-32 mx-auto rounded-full"
                   src="https://images.unsplash.com/photo-1598097184752-6afbd05de11c" />
                </motion.div>
                
                <h2 className="text-3xl font-bold text-[#2ED1A2] mb-4">Selamat! 🎉</h2>
                <p className="text-xl mb-2">Kamu mendapatkan</p>
                <p className="text-4xl font-bold text-[#2ED1A2] mb-6">{redeemResult.reward}</p>
                
                <Button
                  onClick={resetRedeem}
                  className="maszdq-button px-8 py-3"
                >
                  Redeem Lagi
                </Button>
              </div>
            ) : (
              <div className="maszdq-card p-8 text-center">
                <AlertCircle size={64} className="text-red-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-red-500 mb-4">Redeem Gagal</h2>
                <p className="text-gray-300 mb-6">{redeemResult.message}</p>
                
                <Button
                  onClick={resetRedeem}
                  className="maszdq-button px-8 py-3"
                >
                  Coba Lagi
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default RedeemPage;