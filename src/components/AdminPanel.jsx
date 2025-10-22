import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Edit, Eye, Calendar, User, Gift, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import AddCodeModal from '@/components/AddCodeModal';
import EditCodeModal from '@/components/EditCodeModal';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const AdminPanel = ({ onLogout }) => {
  const [codes, setCodes] = useState([]);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('codes');
  const [codeStatusTab, setCodeStatusTab] = useState('active');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingCode, setEditingCode] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const savedCodes = JSON.parse(localStorage.getItem('maszdq_codes') || '[]');
    const savedHistory = JSON.parse(localStorage.getItem('maszdq_history') || '[]');
    setCodes(savedCodes.sort((a, b) => a.code.localeCompare(b.code)));
    setHistory(savedHistory.sort((a, b) => new Date(b.redeemedAt) - new Date(a.redeemedAt)));
  };

  const handleDeleteCode = (codeToDelete) => {
    const updatedCodes = codes.filter(code => code.code !== codeToDelete);
    setCodes(updatedCodes);
    localStorage.setItem('maszdq_codes', JSON.stringify(updatedCodes));
    
    toast({
      title: "Berhasil",
      description: "Kode berhasil dihapus!",
    });
  };

  const handleEditCode = (code) => {
    setEditingCode(code);
    setShowEditModal(true);
  };

  const handleAddCode = (newCode) => {
    const codeExists = codes.some(
      (existingCode) => existingCode.code.toLowerCase() === newCode.code.toLowerCase()
    );

    if (codeExists) {
      toast({
        title: "Peringatan",
        description: "Kode sudah ada di daftar kode. Silakan gunakan kode lain.",
        variant: "destructive",
      });
      return;
    }

    const updatedCodes = [...codes, { ...newCode, isUsed: false }];
    setCodes(updatedCodes.sort((a, b) => a.code.localeCompare(b.code)));
    localStorage.setItem('maszdq_codes', JSON.stringify(updatedCodes));
    setShowAddModal(false);
    
    toast({
      title: "Berhasil",
      description: "Kode baru berhasil ditambahkan!",
    });
  };

  const handleUpdateCode = (updatedCode) => {
    const updatedCodes = codes.map(code => 
      code.code === editingCode.code ? { ...code, ...updatedCode } : code
    );
    setCodes(updatedCodes.sort((a, b) => a.code.localeCompare(b.code)));
    localStorage.setItem('maszdq_codes', JSON.stringify(updatedCodes));
    setShowEditModal(false);
    setEditingCode(null);
    
    toast({
      title: "Berhasil",
      description: "Kode berhasil diperbarui!",
    });
  };

  const handleClearHistory = () => {
    localStorage.removeItem('maszdq_history');
    setHistory([]);
    toast({
      title: 'Berhasil!',
      description: 'Semua riwayat redeem telah dihapus.',
    });
  };

  const activeCodes = codes.filter(code => !code.isUsed);
  const usedCodes = codes.filter(code => code.isUsed);

  const renderCodeList = (codeList) => {
    if (codeList.length === 0) {
      return (
        <div className="text-center py-12 text-gray-400">
          <Gift size={64} className="mx-auto mb-4 opacity-50" />
          <p>Tidak ada kode dalam kategori ini.</p>
        </div>
      );
    }

    return codeList.map((code, index) => (
      <motion.div
        key={code.code}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05 }}
        className="maszdq-card p-6 flex justify-between items-center"
      >
        <div>
          <h3 className="text-xl font-bold text-[#2ED1A2]">{code.code}</h3>
          <p className="text-gray-300">Hadiah: {code.reward}</p>
          <span className={code.isUsed ? 'status-used' : 'status-active'}>
            {code.isUsed ? 'Sudah Dipakai' : 'Aktif'}
          </span>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => handleEditCode(code)}
            variant="outline"
            size="sm"
            className="border-[#2ED1A2] text-[#2ED1A2] hover:bg-[#2ED1A2] hover:text-black"
          >
            <Edit size={16} />
          </Button>
          <Button
            onClick={() => handleDeleteCode(code.code)}
            variant="outline"
            size="sm"
            className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </motion.div>
    ));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <div className="admin-panel rounded-2xl p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Admin Panel</h1>
            <Button
              onClick={() => setShowAddModal(true)}
              className="maszdq-button flex items-center gap-2"
            >
              <Plus size={20} />
              Tambah Kode
            </Button>
          </div>

          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setActiveTab('codes')}
              className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
                activeTab === 'codes'
                  ? 'maszdq-button'
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
            >
              <Eye size={20} />
              Kelola Kode ({codes.length})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
                activeTab === 'history'
                  ? 'maszdq-button'
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
            >
              <Calendar size={20} />
              Riwayat Redeem ({history.length})
            </button>
          </div>

          {activeTab === 'codes' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              <div className="flex gap-2 mb-6 p-2 bg-gray-900/50 rounded-lg">
                <button
                  onClick={() => setCodeStatusTab('active')}
                  className={`flex-1 text-center py-2.5 rounded-md font-semibold transition-all flex items-center justify-center gap-2 ${
                    codeStatusTab === 'active' ? 'maszdq-button' : 'bg-transparent text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <CheckCircle size={18} />
                  Aktif ({activeCodes.length})
                </button>
                <button
                  onClick={() => setCodeStatusTab('used')}
                  className={`flex-1 text-center py-2.5 rounded-md font-semibold transition-all flex items-center justify-center gap-2 ${
                    codeStatusTab === 'used' ? 'maszdq-button' : 'bg-transparent text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <XCircle size={18} />
                  Sudah Dipakai ({usedCodes.length})
                </button>
              </div>
              <div className="grid gap-4">
                {codeStatusTab === 'active' ? renderCodeList(activeCodes) : renderCodeList(usedCodes)}
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              <div className="flex justify-end mb-4">
                {history.length > 0 && (
                   <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" className="flex items-center gap-2">
                        <Trash2 size={16} />
                        Hapus Semua Riwayat
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="maszdq-card">
                      <AlertDialogHeader>
                        <AlertDialogTitle>Apakah Anda yakin?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Tindakan ini tidak dapat dibatalkan. Ini akan menghapus semua data riwayat redeem secara permanen.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Batal</AlertDialogCancel>
                        <AlertDialogAction onClick={handleClearHistory} className="bg-red-600 hover:bg-red-700">
                          Ya, Hapus Semua
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
              <div className="grid gap-4">
                {history.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <Calendar size={64} className="mx-auto mb-4 opacity-50" />
                    <p>Belum ada riwayat redeem</p>
                  </div>
                ) : (
                  history.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="maszdq-card p-6"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold text-[#2ED1A2]">{item.code}</h3>
                          <p className="text-gray-300">Hadiah: {item.reward}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <User size={14} />
                              {item.userInfo}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {new Date(item.redeemedAt).toLocaleString('id-ID')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      <AddCodeModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddCode}
      />

      {editingCode && (
        <EditCodeModal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setEditingCode(null);
          }}
          code={editingCode}
          onUpdate={handleUpdateCode}
        />
      )}
    </div>
  );
};

export default AdminPanel;