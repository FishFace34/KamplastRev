import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Plus, Trash2, X, Save } from 'lucide-react';
import AdminLayout from './AdminLayout';

const PartnerManager = () => {
    const { partners, addPartner, deletePartner } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    // Form State
    const [name, setName] = useState('');
    // For now we just use placeholders or text URLs as we don't have real upload
    const [logoUrl, setLogoUrl] = useState('');

    const openAddModal = () => {
        setName('');
        setLogoUrl('');
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        addPartner({
            name,
            logo: logoUrl || '/img/placeholder_logo.png'
        });
        setIsModalOpen(false);
    };

    const handleDeleteClick = (id: string) => {
        setDeleteId(id);
    };

    const confirmDelete = () => {
        if (deleteId) {
            deletePartner(deleteId);
            setDeleteId(null);
        }
    };

    return (
        <AdminLayout>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Gestionare Parteneri</h1>
                <button
                    onClick={openAddModal}
                    className="bg-kamplast-red text-white px-4 py-2 rounded-lg flex items-center hover:bg-red-700 transition"
                >
                    <Plus size={20} className="mr-2" />
                    Adaugă Partener
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {partners.map((partner) => (
                    <div key={partner.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center relative group">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteClick(partner.id);
                            }}
                            className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors p-1 z-10"
                            title="Șterge"
                        >
                            <Trash2 size={18} />
                        </button>
                        <div className="h-24 w-full flex items-center justify-center mb-4 bg-gray-50 rounded-lg p-4">
                            <img src={partner.logo} alt={partner.name} className="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300" />
                        </div>
                        <h3 className="font-bold text-gray-800 text-lg">{partner.name}</h3>
                    </div>
                ))}

                {partners.length === 0 && (
                    <div className="col-span-full bg-gray-50 rounded-xl p-12 text-center text-gray-500 border border-dashed border-gray-300">
                        <p>Nu există parteneri adăugați.</p>
                    </div>
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-lg text-gray-900">Partener Nou</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nume Partener</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kamplast-red outline-none"
                                    required
                                />
                            </div>

                            {/* Mock Upload Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL (Demo)</label>
                                <input
                                    type="text"
                                    value={logoUrl}
                                    onChange={(e) => setLogoUrl(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kamplast-red outline-none text-xs font-mono"
                                    placeholder="https://example.com/logo.png"
                                />
                                <p className="text-xs text-gray-400 mt-1">Inserează link-ul către logo.</p>

                                {logoUrl && (
                                    <div className="mt-2 h-20 w-full bg-gray-50 rounded border border-gray-200 flex items-center justify-center p-2">
                                        <img
                                            src={logoUrl}
                                            alt="Preview"
                                            className="max-h-full max-w-full object-contain"
                                            onError={(e) => { (e.target as HTMLImageElement).src = '/img/placeholder_logo.png' }}
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full bg-kamplast-red text-white py-3 rounded-lg font-bold hover:bg-red-700 transition flex justify-center items-center"
                                >
                                    <Save size={18} className="mr-2" />
                                    Salvează
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteId && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden p-6 text-center">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Trash2 size={24} className="text-red-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Ștergere Partener</h3>
                        <p className="text-gray-500 mb-6">Ești sigur că vrei să ștergi acest partener? Această acțiune nu poate fi anulată.</p>
                        <div className="flex gap-3 justify-center">
                            <button
                                onClick={() => setDeleteId(null)}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                            >
                                Anulează
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition"
                            >
                                Șterge
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default PartnerManager;
