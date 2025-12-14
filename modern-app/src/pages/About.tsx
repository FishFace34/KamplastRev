

const About = () => {
    return (
        <div className="bg-white">
            {/* Header */}
            <div className="bg-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Despre Noi</h1>
                    <p className="text-xl text-gray-600">Povestea și valorile Kamplast</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-kamplast-red mb-6">Partenerul tău de încredere</h2>
                        <div className="prose prose-lg text-gray-600 space-y-4">
                            <p>
                                Societatea <strong>SC KAMPLAST IMPEX SRL</strong> activează pe piața românească de profil,
                                dezvoltându-se permanent, având o creștere continuă a vânzărilor și o îmbunătățire constantă a produselor și serviciilor oferite clienților.
                            </p>
                            <p>
                                Comercializăm o gamă variată de profile din PVC și aluminiu, accesorii tâmplărie, sisteme retractabile tip pergolă,
                                precum și echipamente și utilaje utilizate pentru prelucrarea profilelor.
                            </p>
                            <p>
                                Suntem distribuitori autorizați pentru branduri de renume:
                            </p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li><strong>Profile PVC:</strong> KMG, Salamander</li>
                                <li><strong>Profile Aluminiu:</strong> Delta Aluminiu (Altest)</li>
                                <li><strong>Feronerie:</strong> Vorne, Kale Kilit, Roto</li>
                            </ul>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <img src="/img/about/client_0.jpg" alt="Partner" className="rounded-lg shadow-lg" />
                        <img src="/img/slider/slide01.jpg" alt="Office" className="rounded-lg shadow-lg mt-8" />
                    </div>
                </div>

                {/* Mission Section */}
                <div className="mt-24 mb-16">
                    <div className="bg-kamplast-dark text-white rounded-2xl p-8 md:p-16 text-center">
                        <h2 className="text-3xl font-bold mb-8">Misiunea Noastră</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="p-6 border border-gray-700 rounded-xl">
                                <h3 className="text-xl font-bold text-kamplast-red mb-4">Calitate</h3>
                                <p className="text-gray-300">
                                    Oferim doar produse certificate ISO, garantând durabilitate și performanță în timp.
                                </p>
                            </div>
                            <div className="p-6 border border-gray-700 rounded-xl">
                                <h3 className="text-xl font-bold text-kamplast-red mb-4">Profesionalism</h3>
                                <p className="text-gray-300">
                                    Echipa noastră de specialiști vă stă la dispoziție cu consultanță tehnică și suport.
                                </p>
                            </div>
                            <div className="p-6 border border-gray-700 rounded-xl">
                                <h3 className="text-xl font-bold text-kamplast-red mb-4">Inovație</h3>
                                <p className="text-gray-300">
                                    Aducem constant pe piață cele mai noi sisteme de pergole și tehnologii în tâmplărie.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
