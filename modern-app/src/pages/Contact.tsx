import type { FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';


const Contact = () => {


    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        alert('Mesajul a fost trimis! Vă vom contacta în curând.');
    };

    return (
        <div className="bg-white">
            <div className="bg-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Contact</h1>
                    <p className="text-xl text-gray-600">Suntem aici pentru a vă ajuta</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-2xl font-bold mb-8">Informații de Contact</h2>
                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                    <MapPin className="text-kamplast-red" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Adresa</h3>
                                    <p className="text-gray-600">
                                        B-dul Nicolae Balcescu nr.67<br />
                                        Ramnicu Valcea, Romania
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                    <Phone className="text-kamplast-red" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Telefon / Fax</h3>
                                    <p className="text-gray-600">0250.820.144</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                    <Mail className="text-kamplast-red" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Email</h3>
                                    <a href="mailto:kamplast.profile@yahoo.com" className="text-kamplast-red hover:underline">
                                        kamplast.profile@yahoo.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                    <Clock className="text-kamplast-red" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Program de lucru</h3>
                                    <p className="text-gray-600">
                                        Luni - Vineri: 08:00 - 17:00<br />
                                        Sâmbătă: 09:00 - 13:00<br />
                                        Duminică: Închis
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Map Embed (Placeholder) */}
                        <div className="mt-12 w-full h-64 bg-gray-200 rounded-lg overflow-hidden relative">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2836.435706509938!2d24.36932431526485!3d45.09999997909834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x474d38a5293693ad%3A0x6338acae432021!2sBulevardul%20Nicolae%20B%C4%83lcescu%2067%2C%20R%C3%A2mnicu%20V%C3%A2lcea!5e0!3m2!1sen!2sro!4v1625680000000!5m2!1sen!2sro"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                        <h2 className="text-2xl font-bold mb-6">Trimite-ne un mesaj</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Nume complet</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-kamplast-red focus:border-transparent outline-none transition-shadow"
                                    placeholder="Ion Popescu"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-kamplast-red focus:border-transparent outline-none transition-shadow"
                                    placeholder="nume@email.com"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-kamplast-red focus:border-transparent outline-none transition-shadow"
                                    placeholder="07xx xxx xxx"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Mesaj</label>
                                <textarea
                                    rows={5}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-kamplast-red focus:border-transparent outline-none transition-shadow"
                                    placeholder="Cum vă putem ajuta?"
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-kamplast-red text-white font-bold py-4 rounded-lg hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            >
                                Trimite Mesaj
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
