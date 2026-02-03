import Link from 'next/link';

export default function ExpertiseSection() {
    const expertises = [
        {
            title: 'Infrastructure',
            subtitle: 'Serveurs & Virtualisation',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800',
            color: 'bg-crsd-orange',
        },
        {
            title: 'Sécurité',
            subtitle: 'Cybersécurité & Contrôle',
            image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=800',
            color: 'bg-red-600',
        },
        {
            title: 'Logiciels Métiers',
            subtitle: 'ERP & Développement',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800',
            color: 'bg-blue-600',
        },
        {
            title: 'Télécoms',
            subtitle: 'Fibre & 5G Privée',
            image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800',
            color: 'bg-green-500',
        },
        {
            title: 'Industrie',
            subtitle: 'Automatisme & IoT',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800',
            color: 'bg-yellow-500',
        },
        {
            title: 'Smart Building',
            subtitle: 'GTB & Energie',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800',
            color: 'bg-indigo-500',
        },
    ];

    return (
        <section className="py-24 bg-white" id="expertise">
            <div className="container-premium">

                <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-2">
                    <div>
                        <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Nos domaines d'expertise</h2>
                        <p className="text-slate-500 font-medium">Une offre globale pour répondre à l'ensemble de vos besoins technologiques.</p>
                    </div>
                    <Link href="#" className="text-sm font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wider mt-6 md:mt-0 transition-colors">
                        Voir toutes les solutions &rarr;
                    </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {expertises.map((expertise, index) => (
                        <div
                            key={index}
                            className="group relative h-64 rounded-xl overflow-hidden cursor-pointer shadow-lg"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                style={{ backgroundImage: `url(${expertise.image})` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

                            <div className="absolute bottom-0 left-0 w-full p-8">
                                <div className="flex items-center space-x-4 mb-1">
                                    {/* The iconic small colored square from mockup */}
                                    <div className={`w-3 h-3 ${expertise.color} shadow-lg shadow-${expertise.color}/50`}></div>
                                    <h3 className="text-2xl font-black text-white tracking-wide">
                                        {expertise.title}
                                    </h3>
                                </div>
                                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest pl-7 group-hover:text-white transition-colors">
                                    {expertise.subtitle}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
