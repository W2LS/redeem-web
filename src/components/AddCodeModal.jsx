import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const AddCodeModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    code: '',
    reward: '',
    image: ''
  });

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

    onAdd(formData);
    // We don't reset the form here, because the parent component (AdminPanel) will close the modal,
    // and if the code already exists, the user might want to edit it.
    // The parent will decide when to close the modal and thus unmount this component.
  };

  const handleClose = () => {
    setFormData({ code: '', reward: '', image: '' });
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
              <h2 className="text-2xl font-bold">Tambah Kode Baru</h2>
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
                  <Plus size={20} />
                  Tambah Kode
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddCodeModal;