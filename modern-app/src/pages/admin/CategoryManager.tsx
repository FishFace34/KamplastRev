import { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { Category } from '../../context/DataContext';
import { Plus, Edit2, Trash2, X, Save } from 'lucide-react';
import AdminLayout from './AdminLayout';

const CategoryManager = () => {
    const { categories, addCategory, updateCategory, deleteCategory } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);

    // Form State
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [slug, setSlug] = useState('');

    const openAddModal = () => {
        setEditingCategory(null);
        setTitle('');
        setDescription('');
        setSlug('');
        setIsModalOpen(true);
    };

    const openEditModal = (category: Category) => {
        setEditingCategory(category);
        setTitle(category.title);
        setDescription(category.description);
        setSlug(category.slug);
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingCategory) {
            updateCategory(editingCategory.id, { title, description, slug });
        } else {
            addCategory({ title, description, slug, image: '/img/placeholder.jpg' });
        }
        setIsModalOpen(false);
    };

    const handleDelete = (id: string) => {
        if (window.confirm('Ești sigur că vrei să ștergi această categorie?')) {
            deleteCategory(id);
        }
    };

    return (
        <AdminLayout>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Gestionare Categorii</h1>
                <button
                    onClick={openAddModal}
                    className="bg-kamplast-red text-white px-4 py-2 rounded-lg flex items-center hover:bg-red-700 transition"
                >
                    <Plus size={20} className="mr-2" />
                    Adaugă Categorie
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-700 font-semibold uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Titlu</th>
                            <th className="px-6 py-4">Slug</th>
                            <th className="px-6 py-4">Descriere</th>
                            <th className="px-6 py-4 text-right">Acțiuni</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {categories.map((cat) => (
                            <tr key={cat.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{cat.title}</td>
                                <td className="px-6 py-4 text-gray-500 font-mono text-xs bg-gray-100 px-2 rounded w-fit">{cat.slug}</td>
                                <td className="px-6 py-4 text-gray-500 text-sm truncate max-w-xs">{cat.description}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button
                                        onClick={() => openEditModal(cat)}
                                        className="text-blue-600 hover:text-blue-800 p-1"
                                    >
                                        <Edit2 size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(cat.id)}
                                        className="text-red-500 hover:text-red-700 p-1"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {categories.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-gray-500 italic">
                                    Nu există categorii. Adaugă una folosind butonul de mai sus.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-lg text-gray-900">
                                {editingCategory ? 'Editează Categoria' : 'Categorie Nouă'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Titlu Categorie</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kamplast-red outline-none"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">URL Simplificat (Slug)</label>
                                <input
                                    type="text"
                                    value={slug}
                                    onChange={(e) => setSlug(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kamplast-red outline-none bg-gray-50 font-mono text-sm"
                                    placeholder="ex: sisteme-pergola"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Descriere Scurtă</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kamplast-red outline-none"
                                    required
                                ></textarea>
                            </div>
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full bg-kamplast-red text-white py-3 rounded-lg font-bold hover:bg-red-700 transition flex justify-center items-center"
                                >
                                    <Save size={18} className="mr-2" />
                                    Salvează Categoria
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default CategoryManager;
