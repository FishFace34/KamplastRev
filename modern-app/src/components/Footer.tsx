
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-kamplast-dark text-white pt-20 pb-10 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Column 1: Brand */}
                    <div>
                        <div className="mb-8">
                            <span className="text-2xl font-bold tracking-tighter text-white">KAMPLAST</span>
                            <span className="text-kamplast-red text-2xl font-bold">.</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-8">
                            Lider în distribuția de profile PVC și aluminiu, utilaje de prelucrare și sisteme de pergole retractabile.
                            Inovație și calitate pentru proiectele tale.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-kamplast-red transition-colors text-white">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-kamplast-red transition-colors text-white">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-kamplast-red transition-colors text-white">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-white font-bold uppercase mb-8 tracking-wider text-sm">Navigare</h3>
                        <ul className="space-y-4 text-sm">
                            <li>
                                <Link to="/produse/pergola" className="text-gray-400 hover:text-white transition-colors flex items-center">
                                    Pergole Retractabile
                                </Link>
                            </li>
                            <li>
                                <Link to="/produse/pvc-kmg" className="text-gray-400 hover:text-white transition-colors flex items-center">
                                    Profile PVC KMG
                                </Link>
                            </li>
                            <li>
                                <Link to="/produse/aluminiu" className="text-gray-400 hover:text-white transition-colors flex items-center">
                                    Profile Aluminiu
                                </Link>
                            </li>
                            <li>
                                <Link to="/produse/utilaje" className="text-gray-400 hover:text-white transition-colors flex items-center">
                                    Utilaje Prelucrare
                                </Link>
                            </li>
                            <li>
                                <Link to="/galerie" className="text-gray-400 hover:text-white transition-colors flex items-center">
                                    Galerie Proiecte
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Contact */}
                    <div>
                        <h3 className="text-white font-bold uppercase mb-8 tracking-wider text-sm">Contact</h3>
                        <ul className="space-y-6 text-sm">
                            <li className="flex items-start text-gray-400 group">
                                <MapPin className="text-kamplast-red mr-4 mt-1 group-hover:text-white transition-colors" size={20} />
                                <span>
                                    B-dul Nicolae Balcescu nr.67<br />
                                    Ramnicu Valcea, Romania
                                </span>
                            </li>
                            <li className="flex items-center text-gray-400 group">
                                <Phone className="text-kamplast-red mr-4 group-hover:text-white transition-colors" size={20} />
                                <span>0250.820.144</span>
                            </li>
                            <li className="flex items-center text-gray-400 group">
                                <Mail className="text-kamplast-red mr-4 group-hover:text-white transition-colors" size={20} />
                                <a href="mailto:kamplast.profile@yahoo.com" className="hover:text-white transition-colors">
                                    kamplast.profile@yahoo.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter/Info */}
                    <div>
                        <h3 className="text-white font-bold uppercase mb-8 tracking-wider text-sm">Program</h3>
                        <div className="text-gray-400 text-sm leading-relaxed p-6 bg-gray-900 rounded-xl border border-gray-800">
                            <div className="flex justify-between mb-2">
                                <span>Luni - Vineri:</span>
                                <span className="text-white">08:00 - 17:00</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span>Sâmbătă:</span>
                                <span className="text-white">09:00 - 13:00</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Duminică:</span>
                                <span className="text-kamplast-red">Închis</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p className="mb-4 md:mb-0">
                        &copy; {new Date().getFullYear()} Kamplast Impex SRL. Toate drepturile rezervate.
                    </p>
                    <div className="flex space-x-8">
                        <Link to="/termeni" className="hover:text-white transition-colors">Termeni și condiții</Link>
                        <Link to="/confidentialitate" className="hover:text-white transition-colors">Politica de confidențialitate</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
