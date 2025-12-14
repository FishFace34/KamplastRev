import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { useData } from '../context/DataContext';

const Navbar = () => {
    const { categories } = useData();
    const [isOpen, setIsOpen] = useState(false);
    // const [activeDropdown, setActiveDropdown] = useState<string | null>(null); // Unused
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Handle sticky navbar effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);


    const navLinkClasses = (path: string) => {
        const isActive = location.pathname === path || (path !== '/' && location.pathname.startsWith(path));
        return clsx(
            "font-medium transition-colors duration-200 relative group py-2",
            scrolled ? "text-gray-700 hover:text-kamplast-red" : "text-gray-800 hover:text-kamplast-red",
            isActive && "text-kamplast-red"
        );
    };

    return (
        <header
            className={clsx(
                "fixed w-full top-0 z-50 transition-all duration-300",
                scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-2" : "bg-white py-4 shadow-sm"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0 z-50">
                        <img
                            src="/img/red/logo.png"
                            alt="Kamplast Logo"
                            className={clsx("transition-all duration-300", scrolled ? "h-10" : "h-12")}
                        />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/despre-noi" className={navLinkClasses("/despre-noi")}>
                            Despre Noi
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-kamplast-red transition-all duration-300 group-hover:w-full"></span>
                        </Link>

                        <div className="relative group">
                            <button className={clsx(navLinkClasses("/produse"), "flex items-center space-x-1")}>
                                <span>Produse</span>
                                <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
                            </button>
                            {/* Mega Menu / Dropdown */}
                            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-screen max-w-sm bg-white shadow-xl rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-gray-100 p-2">
                                <div className="grid gap-1">
                                    {categories.map((cat) => (
                                        <Link
                                            key={cat.id}
                                            to={`/produse/${cat.slug}`}
                                            className="block px-4 py-3 hover:bg-red-50 rounded-lg group/item"
                                        >
                                            <div className="text-sm font-semibold text-gray-900 group-hover/item:text-kamplast-red">{cat.title}</div>
                                            <div className="text-xs text-gray-500 truncate">{cat.description}</div>
                                        </Link>
                                    ))}
                                    {categories.length === 0 && (
                                        <div className="px-4 py-3 text-sm text-gray-500 italic">Nicio categorie definită</div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <Link to="/galerie" className={navLinkClasses("/galerie")}>
                            Galerie
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-kamplast-red transition-all duration-300 group-hover:w-full"></span>
                        </Link>

                        <Link to="/contact" className="px-6 py-2.5 bg-kamplast-dark text-white rounded-full hover:bg-kamplast-red transition-colors shadow-lg shadow-gray-200 text-sm font-medium">
                            Contactează-ne
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-800 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={clsx(
                "fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col pt-24 px-6",
                isOpen ? "translate-x-0" : "translate-x-full"
            )}>
                <div className="flex flex-col space-y-6 text-lg font-medium text-gray-900">
                    <Link to="/" className="border-b border-gray-100 pb-2">Acasă</Link>
                    <Link to="/despre-noi" className="border-b border-gray-100 pb-2">Despre Noi</Link>
                    <div className="space-y-4">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Produse</span>
                        {categories.map((cat) => (
                            <Link key={cat.id} to={`/produse/${cat.slug}`} className="block pl-4 text-base hover:text-kamplast-red">
                                {cat.title}
                            </Link>
                        ))}
                    </div>
                    <Link to="/galerie" className="border-b border-gray-100 pb-2">Galerie Foto</Link>
                    <Link to="/contact" className="text-kamplast-red">Contact</Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
