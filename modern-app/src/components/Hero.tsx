import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
    {
        id: 1,
        image: '/img/slider/slide01.jpg',
        title: 'Calitate Superioară',
        subtitle: 'Distribuitor autorizat de profile PVC premium.',
        link: '/produse/pvc-kmg'
    },
    {
        id: 2,
        image: '/img/slider/slide2.jpg',
        title: 'Tehnologie Avansată',
        subtitle: 'Utilaje performante pentru o producție eficientă.',
        link: '/produse/utilaje'
    },
    {
        id: 3,
        image: '/img/slider/slide3.jpg',
        title: 'Design Modern',
        subtitle: 'Sisteme pergolă retractabile pentru spații elegante.',
        link: '/produse/pergola'
    }
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="relative h-[85vh] w-full overflow-hidden bg-kamplast-dark text-white">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2 }}
                    className="absolute inset-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
                        style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
                    />
                    {/* Gradient Overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                </motion.div>
            </AnimatePresence>

            <div className="relative h-full max-w-7xl mx-auto px-4 md:px-8 flex items-center z-10">
                <div className="max-w-3xl">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentSlide}
                            initial={{ x: -50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 50, opacity: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <span className="inline-block py-1 px-3 mb-4 border border-white/30 rounded-full text-sm font-medium tracking-wider uppercase backdrop-blur-sm">
                                Kamplast Impex
                            </span>
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                                {slides[currentSlide].title}
                            </h1>
                            <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light max-w-lg">
                                {slides[currentSlide].subtitle}
                            </p>
                            <div className="flex space-x-4">
                                <Link
                                    to={slides[currentSlide].link}
                                    className="px-8 py-4 bg-kamplast-red hover:bg-red-700 text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-red-900/50 flex items-center group"
                                >
                                    Explorează
                                    <ArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    to="/contact"
                                    className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg backdrop-blur-md border border-white/20 transition-colors"
                                >
                                    Contact
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Navigation Arrows */}
            <div className="absolute bottom-10 right-10 flex space-x-2 z-20">
                <button onClick={prevSlide} className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors border border-white/10">
                    <ChevronLeft size={24} />
                </button>
                <button onClick={nextSlide} className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors border border-white/10">
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 h-1 bg-white/10 w-full">
                <motion.div
                    key={currentSlide}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 6, ease: "linear" }}
                    className="h-full bg-kamplast-red"
                />
            </div>
        </div>
    );
};

export default Hero;
