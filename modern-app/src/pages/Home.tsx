import Hero from '../components/Hero';
import { Monitor, Settings, Users, ArrowRight, CheckCircle, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';

const FeatureCard = ({ icon: Icon, title, description, link, delay }: { icon: any, title: string, description: string, link: string, delay: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
    >
        <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-kamplast-red transition-colors duration-300">
            <Icon size={28} className="text-kamplast-red group-hover:text-white transition-colors duration-300" />
        </div>
        <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-kamplast-red transition-colors">{title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
        <Link to={link} className="inline-flex items-center text-sm font-semibold text-gray-900 hover:text-kamplast-red transition-colors">
            Află mai multe <ArrowRight size={16} className="ml-1" />
        </Link>
    </motion.div>
);

const Home = () => {
    const { partners } = useData();

    return (
        <div className="bg-gray-50 overflow-hidden">
            <Hero />

            {/* Intro Section - Modern Centered */}
            <section className="py-24 relative">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-kamplast-red font-bold tracking-widest uppercase text-xs mb-4 block"
                    >
                        Despre Noi
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 leading-tight"
                    >
                        Excelență în distribuția de <br /> <span className="text-kamplast-red">profile și sisteme arhitecturale</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-600 leading-relaxed font-light"
                    >
                        Kamplast Impex este partenerul tău de încredere pentru soluții complete în industria tâmplăriei PVC și aluminiu.
                        Aducem inovație prin sisteme de pergole retractabile și utilaje de ultimă generație.
                    </motion.p>
                </div>
            </section>

            {/* Bento Grid Services */}
            <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={Monitor}
                        title="Profile PVC"
                        description="Sinteza ideală între frumusețe și funcționalitate. Distribuitor unic KMG pentru o izolație termică superioară."
                        link="/produse/pvc-kmg"
                        delay={0}
                    />
                    <FeatureCard
                        icon={Settings}
                        title="Profile Aluminiu"
                        description="Sisteme ALTEST vopsite în câmp electrostatic, garantând durabilitate și versatilitate arhitecturală."
                        link="/produse/aluminiu"
                        delay={0.1}
                    />
                    <FeatureCard
                        icon={Users}
                        title="Utilaje Prelucrare"
                        description="Echipamente profesionale pentru linii de producție tâmplărie PVC și Aluminiu, pentru afacerea ta."
                        link="/produse/utilaje"
                        delay={0.2}
                    />
                </div>
            </section>

            {/* Feature Split Section: Pergola */}
            <section className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="lg:w-1/2 relative"
                        >
                            <div className="absolute -inset-4 bg-kamplast-red/10 rounded-3xl transform -rotate-2"></div>
                            <img
                                src="/img/about/responsive.jpg"
                                alt="Sisteme Pergola"
                                className="relative rounded-2xl shadow-2xl w-full object-cover h-[500px]"
                            />
                        </motion.div>
                        <div className="lg:w-1/2">
                            <span className="text-kamplast-red font-bold tracking-widest uppercase text-xs mb-2 block">Premium Outdoor Living</span>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Sisteme Pergolă Retractabile</h2>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                Transformă orice spațiu exterior într-o oază de confort. Sistemele noastre de pergole retractabile din aluminiu oferă protecție completă împotriva soarelui, ploii și zăpezii.
                            </p>

                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center text-gray-700">
                                    <CheckCircle size={20} className="text-kamplast-red mr-3" /> Structure din aluminiu extrudat
                                </li>
                                <li className="flex items-center text-gray-700">
                                    <CheckCircle size={20} className="text-kamplast-red mr-3" /> Automatizare completă și iluminare LED
                                </li>
                                <li className="flex items-center text-gray-700">
                                    <CheckCircle size={20} className="text-kamplast-red mr-3" /> Materiale rezistente la intemperii
                                </li>
                            </ul>

                            <Link
                                to="/produse/pergola"
                                className="inline-flex items-center px-8 py-4 bg-gray-900 text-white font-bold rounded-lg hover:bg-kamplast-red transition-colors"
                            >
                                Vezi Colecția
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials / Quote Section */}
            <section className="py-20 bg-kamplast-red text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('/img/pattern.png')]"></div>
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <Quote size={48} className="mx-auto mb-6 opacity-50" />
                    <blockquote className="text-2xl md:text-3xl font-medium mb-8 leading-snug">
                        "Calitatea este prioritatea noastră absolută. De peste 15 ani, oferim partenerilor noștri nu doar produse, ci soluții pentru succes."
                    </blockquote>
                    <cite className="not-italic font-bold tracking-wider opacity-80">- Echipa Kamplast</cite>
                </div>
            </section>

            {/* Partners Marquee */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <p className="text-center text-gray-400 text-sm font-semibold uppercase tracking-widest mb-10">Parteneri de încredere</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
                        {partners.map((partner) => (
                            <img
                                key={partner.id}
                                src={partner.logo}
                                alt={partner.name}
                                className="h-12 md:h-16 object-contain grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
