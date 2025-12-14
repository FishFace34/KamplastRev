import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderOpen, Package, LogOut, User, Handshake } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import clsx from 'clsx';

const AdminLayout = ({ children }: { children: ReactNode }) => {
    const location = useLocation();
    const { logout } = useAuth();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
        { icon: FolderOpen, label: 'Categorii', path: '/admin/categories' },
        { icon: Package, label: 'Produse', path: '/admin/products' },
        { icon: Handshake, label: 'Parteneri', path: '/admin/partners' },
    ];

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full z-10">
                <div className="p-6 border-b border-gray-800">
                    <span className="text-2xl font-bold tracking-tighter">KAMPLAST</span>
                    <span className="text-kamplast-red text-xs block mt-1 tracking-widest uppercase opacity-70">Admin Panel</span>
                </div>

                <nav className="flex-grow p-4 space-y-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={clsx(
                                    "flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors",
                                    isActive ? "bg-kamplast-red text-white shadow-lg shadow-red-900/20" : "text-gray-400 hover:bg-white/5 hover:text-white"
                                )}
                            >
                                <Icon size={20} />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <Link to="/" className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white transition-colors">
                        <LogOut size={20} />
                        <span className="font-medium">Înapoi la Site</span>
                    </Link>
                    <button
                        onClick={logout}
                        className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-kamplast-red hover:bg-white/5 transition-colors text-left"
                    >
                        <User size={20} />
                        <span className="font-medium">Deconectare</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;
