import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCategoryPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const { categories, products } = useData();

    // Find current category
    const category = categories.find(c => c.slug === slug);

    // Filter products for this category
    const categoryProducts = category
        ? products.filter(p => p.categoryId === category.id)
        : [];

    if (!category) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Categorie inexistentă</h2>
                <Link to="/" className="text-kamplast-red hover:underline flex items-center">
                    <ArrowLeft size={20} className="mr-2" />
                    Înapoi la Acasă
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Category Header */}
            <div className="relative bg-slate-900 text-white py-24 px-4 overflow-hidden">
                <div className="absolute inset-0 opacity-40 bg-cover bg-center" style={{ backgroundImage: `url(${category.image || '/img/placeholder.jpg'})` }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>

                <div className="relative max-w-7xl mx-auto z-10">
                    <Link to="/" className="inline-flex items-center text-gray-300 hover:text-white mb-6 transition-colors">
                        <ArrowLeft size={18} className="mr-2" />
                        Acasă
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{category.title}</h1>
                    <p className="text-xl text-gray-300 max-w-2xl font-light">{category.description}</p>
                </div>
            </div>

            {/* Product Grid */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-10 relative z-20">
                {categoryProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categoryProducts.map((product, idx) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100"
                            >
                                <div className="h-64 overflow-hidden relative">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                                </div>
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-kamplast-red transition-colors">{product.name}</h3>
                                        {product.price && (
                                            <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-lg">
                                                {product.price}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-gray-600 mb-6 text-sm line-clamp-3">{product.description}</p>
                                    <Link
                                        to="/contact"
                                        className="w-full block text-center bg-gray-900 text-white py-3 rounded-lg hover:bg-kamplast-red transition-colors font-medium"
                                    >
                                        Solicită Ofertă
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-12 rounded-xl shadow-sm text-center border border-gray-100">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                            <ShoppingBag size={32} className="text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Niciun produs momentan</h3>
                        <p className="text-gray-500">Această categorie nu are produse listate încă.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductCategoryPage;
