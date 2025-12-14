import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

// --- Types ---
export interface Category {
    id: string;
    title: string;
    description: string;
    slug: string;
    image?: string;
}

export interface Product {
    id: string;
    categoryId: string;
    name: string;
    description: string;
    price?: string;
    image: string;
    features?: string[];
}

export interface Partner {
    id: string;
    name: string;
    logo: string;
}

interface DataContextType {
    categories: Category[];
    products: Product[];
    addCategory: (category: Omit<Category, 'id'>) => void;
    updateCategory: (id: string, category: Partial<Category>) => void;
    deleteCategory: (id: string) => void;
    addProduct: (product: Omit<Product, 'id'>) => void;
    updateProduct: (id: string, product: Partial<Product>) => void;
    deleteProduct: (id: string) => void;
    partners: Partner[];
    addPartner: (partner: Omit<Partner, 'id'>) => void;
    deletePartner: (id: string) => void;
}

// --- Initial Data (Seed) ---
const INITIAL_CATEGORIES: Category[] = [
    { id: '1', title: 'Sisteme Pergolă', description: 'Soluții retractabile premium pentru terase.', slug: 'pergola', image: '/img/about/responsive.jpg' },
    { id: '2', title: 'Profile PVC', description: 'Distribuitor autorizat KMG & Salamander.', slug: 'pvc-kmg', image: '/img/cards/pvc.jpg' },
    { id: '3', title: 'Profile Aluminiu', description: 'Sisteme arhitecturale ALTEST.', slug: 'aluminiu', image: '/img/cards/alu.jpg' },
    { id: '4', title: 'Utilaje', description: 'Linii complete de producție.', slug: 'utilaje', image: '/img/cards/utilaje.jpg' },
];

const INITIAL_PRODUCTS: Product[] = [
    { id: '101', categoryId: '1', name: 'Pergola Bioclimatică', description: 'Lamele de aluminiu rotative.', image: '/img/about/responsive.jpg' },
    { id: '102', categoryId: '2', name: 'Profil KMG 70mm', description: 'Izolare termică superioară.', image: '/img/cards/pvc.jpg' },
];

const INITIAL_PARTNERS: Partner[] = [
    { id: '1', name: 'Salamander', logo: '/img/partners/salamander.png' },
    { id: '2', name: 'KMG', logo: '/img/partners/kmg.png' },
    { id: '3', name: 'Altest', logo: '/img/partners/altest.png' },
];

// --- Context ---
const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
    // Initialize state from localStorage or seed data
    const [categories, setCategories] = useState<Category[]>(() => {
        const saved = localStorage.getItem('kamplast_categories');
        return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    });

    const [products, setProducts] = useState<Product[]>(() => {
        const saved = localStorage.getItem('kamplast_products');
        return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    });

    const [partners, setPartners] = useState<Partner[]>(() => {
        const saved = localStorage.getItem('kamplast_partners');
        return saved ? JSON.parse(saved) : INITIAL_PARTNERS;
    });

    // Save to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem('kamplast_categories', JSON.stringify(categories));
    }, [categories]);

    useEffect(() => {
        localStorage.setItem('kamplast_products', JSON.stringify(products));
    }, [products]);

    useEffect(() => {
        localStorage.setItem('kamplast_partners', JSON.stringify(partners));
    }, [partners]);

    // --- Actions ---
    const addCategory = (category: Omit<Category, 'id'>) => {
        const newCategory = { ...category, id: crypto.randomUUID() };
        setCategories(prev => [...prev, newCategory]);
    };

    const updateCategory = (id: string, updated: Partial<Category>) => {
        setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updated } : c));
    };

    const deleteCategory = (id: string) => {
        setCategories(prev => prev.filter(c => c.id !== id));
        // Optional: cascading delete for products could go here
    };

    const addProduct = (product: Omit<Product, 'id'>) => {
        const newProduct = { ...product, id: crypto.randomUUID() };
        setProducts(prev => [...prev, newProduct]);
    };

    const updateProduct = (id: string, updated: Partial<Product>) => {
        setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
    };

    const deleteProduct = (id: string) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    const addPartner = (partner: Omit<Partner, 'id'>) => {
        const newPartner = { ...partner, id: crypto.randomUUID() };
        setPartners(prev => [...prev, newPartner]);
    };

    const deletePartner = (id: string) => {
        setPartners(prev => prev.filter(p => p.id !== id));
    };

    return (
        <DataContext.Provider value={{
            categories, products, partners,
            addCategory, updateCategory, deleteCategory,
            addProduct, updateProduct, deleteProduct,
            addPartner, deletePartner
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
