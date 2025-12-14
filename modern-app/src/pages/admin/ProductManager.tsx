import { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { Product } from '../../context/DataContext';
import { Plus, Edit2, Trash2, X, Save } from 'lucide-react';
import AdminLayout from './AdminLayout';

const ProductManager = () => {
    const { products, categories, addProduct, updateProduct, deleteProduct } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    // Form State
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [price, setPrice] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    // Helper to get category name
    const getCategoryName = (id: string) => categories.find(c => c.id === id)?.title || 'Necunoscută';

    const openAddModal = () => {
        setEditingProduct(null);
        setName('');
        setDescription('');
        setCategoryId(categories[0]?.id || '');
        setPrice('');
        setImageUrl('');
        setIsModalOpen(true);
    };

    const openEditModal = (product: Product) => {
        setEditingProduct(product);
        setName(product.name);
        setDescription(product.description);
        setCategoryId(product.categoryId);
        setPrice(product.price || '');
        setImageUrl(product.image);
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const productData = {
            name,
            description,
            categoryId,
            price,
            image: imageUrl || '/img/placeholder.jpg'
        };

        if (editingProduct) {
            updateProduct(editingProduct.id, productData);
        } else {
            addProduct(productData);
        }
        setIsModalOpen(false);
    };

    const handleDeleteClick = (id: string) => {
        setDeleteId(id);
    };

    const confirmDelete = () => {
        if (deleteId) {
            deleteProduct(deleteId);
            setDeleteId(null);
        }
    };

    return (
        <AdminLayout>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Gestionare Produse</h1>
                <button
                    onClick={openAddModal}
                    className="bg-kamplast-red text-white px-4 py-2 rounded-lg flex items-center hover:bg-red-700 transition"
                    disabled={categories.length === 0}
                >
                    <Plus size={20} className="mr-2" />
                    Adaugă Produs
                </button>
            </div>

            {categories.length === 0 && (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 text-yellow-700">
                    <p className="font-bold">Atenție!</p>
                    <p>Trebuie să creezi cel puțin o categorie înainte de a adăuga produse.</p>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-700 font-semibold uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Nume Produs</th>
                            <th className="px-6 py-4">Categorie</th>
                            <th className="px-6 py-4">Preț</th>
                            <th className="px-6 py-4 text-right">Acțiuni</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {products.map((prod) => (
                            <tr key={prod.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900 flex items-center">
                                    <div className="w-10 h-10 bg-gray-200 rounded-lg mr-3 overflow-hidden">
                                        <img src={prod.image} alt="" className="w-full h-full object-cover" />
                                    </div>
                                    {prod.name}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    <span className="bg-gray-100 px-2 py-1 rounded text-xs uppercase tracking-wide font-semibold text-gray-500">
                                        {getCategoryName(prod.categoryId)}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-600 font-mono text-sm">{prod.price || '-'}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button
                                        onClick={() => openEditModal(prod)}
                                        className="text-blue-600 hover:text-blue-800 p-1"
                                    >
                                        <Edit2 size={18} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDeleteClick(prod.id);
                                        }}
                                        className="text-red-500 hover:text-red-700 p-1"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-gray-500 italic">
                                    Nu există produse.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Delete Confirmation Modal */}
            {deleteId && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden p-6 text-center">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Trash2 size={24} className="text-red-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Ștergere Produs</h3>
                        <p className="text-gray-500 mb-6">Ești sigur că vrei să ștergi acest produs? Această acțiune nu poate fi anulată.</p>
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

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-lg text-gray-900">
                                {editingProduct ? 'Editează Produsul' : 'Produs Nou'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nume Produs</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kamplast-red outline-none"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Categorie</label>
                                    <select
                                        value={categoryId}
                                        onChange={(e) => setCategoryId(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kamplast-red outline-none"
                                        required
                                    >
                                        <option value="" disabled>Alege...</option>
                                        {categories.map(c => (
                                            <option key={c.id} value={c.id}>{c.title}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Preț (Opțional)</label>
                                    <input
                                        type="text"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kamplast-red outline-none"
                                        placeholder="€"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Descriere</label>
                                    <textarea
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        rows={4}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kamplast-red outline-none"
                                        required
                                    ></textarea>
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">URL Imagine</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={imageUrl}
                                            onChange={(e) => setImageUrl(e.target.value)}
                                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kamplast-red outline-none text-sm"
                                            placeholder="https://example.com/image.jpg"
                                        />
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1">Inserează link-ul direct către imagine.</p>

                                    {imageUrl && (
                                        <div className="mt-3 relative h-40 w-full bg-gray-50 rounded-lg border border-gray-200 overflow-hidden flex items-center justify-center">
                                            <img
                                                src={imageUrl}
                                                alt="Previzualizare"
                                                className="h-full object-contain"
                                                onError={(e) => { (e.target as HTMLImageElement).src = '/img/placeholder_logo.png' }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full bg-kamplast-red text-white py-3 rounded-lg font-bold hover:bg-red-700 transition flex justify-center items-center"
                                >
                                    <Save size={18} className="mr-2" />
                                    Salvează Produsul
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default ProductManager;
