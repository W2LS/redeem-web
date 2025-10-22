import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const EditCodeModal = ({ isOpen, onClose, code, onUpdate }) => {
  const [formData, setFormData] = useState({
    code: '',
    reward: '',
    image: '',
    isUsed: false
  });

  useEffect(() => {
    if (code) {
      setFormData(code);
    }
  }, [code]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.code.trim() || !formData.reward.trim()) {
      toast({
        title: "Error",
        description: "Kode dan hadiah harus diisi!",
        variant: "destructive",
      });
      return;
    }

    onUpdate(formData);
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="maszdq-card p-8 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Edit Kode</h2>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Kode Redeem</label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  placeholder="Contoh: MASZ-123"
                  className="w-full px-4 py-3 maszdq-input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Hadiah</label>
                <input
                  type="text"
                  value={formData.reward}
                  onChange={(e) => setFormData({ ...formData, reward: e.target.value })}
                  placeholder="Contoh: 5 Diamond"
                  className="w-full px-4 py-3 maszdq-input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Gambar (Opsional)</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="Nama gambar atau URL"
                  className="w-full px-4 py-3 maszdq-input"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isUsed"
                  checked={formData.isUsed}
                  onChange={(e) => setFormData({ ...formData, isUsed: e.target.checked })}
                  className="w-4 h-4 text-[#2ED1A2] bg-gray-700 border-gray-600 rounded focus:ring-[#2ED1A2]"
                />
                <label htmlFor="isUsed" className="text-sm font-medium">
                  Tandai sebagai sudah digunakan
                </label>
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  onClick={handleClose}
                  variant="outline"
                  className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="flex-1 maszdq-button flex items-center justify-center gap-2"
                >
                  <Save size={20} />
                  Simpan
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EditCodeModal;