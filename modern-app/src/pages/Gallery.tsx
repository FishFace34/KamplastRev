import { useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // In a real app, these would come from an API or config
    // For now we map some existing images as placeholders
    const images = [
        '/img/about/responsive.jpg',
        '/img/slider/slide01.jpg',
        '/img/slider/slide2.jpg',
        '/img/slider/slide3.jpg',
        '/img/portfolio/thumb/deltaaluminiu_certificat1.jpg',
        '/img/portfolio/thumb/kmg_certificat1.jpg',
        // We would need more actual gallery images here
    ];

    return (
        <div className="bg-white">
            <div className="bg-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Galerie Foto</h1>
                    <p className="text-xl text-gray-600">Portofoliul nostru de lucrări și produse</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((src, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedImage(src)}
                            className="aspect-video cursor-pointer overflow-hidden rounded-lg shadow-md group relative"
                        >
                            <img
                                src={src}
                                alt={`Gallery ${index}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <span className="text-white font-medium px-4 py-2 border border-white rounded">Zoom</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
                    <button
                        className="absolute top-4 right-4 text-white hover:text-red-500 p-2"
                        onClick={() => setSelectedImage(null)}
                    >
                        <X size={32} />
                    </button>
                    <img
                        src={selectedImage}
                        alt="Full view"
                        className="max-h-[90vh] max-w-[90vw] object-contain rounded-sm"
                    />
                </div>
            )}
        </div>
    );
};

export default Gallery;
