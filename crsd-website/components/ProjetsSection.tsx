import Link from 'next/link';
import { ArrowRight, Trophy } from 'lucide-react';

export default function ProjetsSection() {
    const projets = [
        {
            title: 'Refonte Infrastructure SD-WAN',
            client: 'Groupe Logistique International',
            keyResult: '0 Coupure',
            keyResultLabel: 'en 12 mois',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200',
            category: 'Infrastructure',
            size: 'large' // Pour le layout asymétrique
        },
        {
            title: 'Migration ERP Cloud Hybride',
            client: 'PME Industrielle (500 pers.)',
            keyResult: '+30%',
            keyResultLabel: 'de Productivité',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800',
            category: 'Logiciels',
            size: 'standard'
        },
        {
            title: 'Smart Building & IoT',
            client: 'Siège Social Assurance',
            keyResult: '-25%',
            keyResultLabel: 'Sur la facture énergétique',
            image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800',
            category: 'Smart Building',
            size: 'standard'
        },
    ];

    return (
        <section className="py-24 bg-white overflow-hidden relative">
            {/* Tech Grid Background - Darker for visibility */}
            <div className="absolute inset-0 z-0 h-full w-full bg-white bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />

            <div className="container-premium">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4 md:px-0">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 text-crsd-orange font-bold uppercase tracking-widest text-xs mb-4">
                            <Trophy size={14} />
                            <span>Réalisations & Preuves</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                            Ils nous font confiance.
                        </h2>
                        <p className="text-slate-600 text-lg">
                            Des résultats concrets pour des entreprises ambitieuses.
                        </p>
                    </div>
                    <Link href="/projets" className="hidden md:inline-flex items-center font-bold text-sm uppercase tracking-wider text-slate-900 hover:text-crsd-orange transition-colors group">
                        Voir tout le portfolio <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Asymmetric Grid / Mobile Carousel */}
                <div className="flex flex-col md:grid md:grid-cols-12 md:gap-8 gap-6 overflow-x-auto snap-x snap-mandatory pb-8 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">

                    {/* Large Featured Card */}
                    <Link href="#" className="md:col-span-8 group relative h-[500px] rounded-[2rem] overflow-hidden shrink-0 w-[90vw] md:w-auto snap-center shadow-lg hover:shadow-2xl transition-all duration-500">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                            style={{ backgroundImage: `url(${projets[0].image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                        <div className="absolute top-6 right-6 md:top-8 md:right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center">
                            <p className="text-2xl md:text-3xl font-black text-white">{projets[0].keyResult}</p>
                            <p className="text-xs text-slate-200 uppercase font-bold tracking-wider">{projets[0].keyResultLabel}</p>
                        </div>

                        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
                            <span className="inline-block bg-crsd-orange text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm mb-4">
                                {projets[0].category}
                            </span>
                            <h3 className="text-3xl md:text-4xl font-black text-white mb-2 max-w-lg leading-tight">
                                {projets[0].title}
                            </h3>
                            <p className="text-slate-300 font-medium text-sm md:text-base border-l-2 border-crsd-orange pl-4">
                                {projets[0].client}
                            </p>
                        </div>
                    </Link>

                    {/* Stacked Standard Cards Column */}
                    <div className="md:col-span-4 flex md:flex-col gap-6 w-[180vw] md:w-auto">
                        {projets.slice(1).map((projet, index) => (
                            <Link key={index} href="#" className="group relative h-[500px] md:h-auto md:flex-1 rounded-[2rem] overflow-hidden shrink-0 w-[90vw] md:w-auto snap-center shadow-lg hover:shadow-2xl transition-all duration-500">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${projet.image})` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90 group-hover:opacity-75 transition-opacity" />

                                <div className="absolute bottom-0 left-0 w-full p-8 md:p-8">
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="inline-block bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm">
                                            {projet.category}
                                        </span>
                                        <div className="text-right">
                                            <p className="text-xl font-black text-crsd-orange">{projet.keyResult}</p>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-white mb-1 leading-tight">
                                        {projet.title}
                                    </h3>
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">
                                        {projet.client}
                                    </p>
                                    <span className="inline-flex items-center text-white text-xs font-bold uppercase tracking-widest group-hover:underline underline-offset-4 decoration-crsd-orange">
                                        Voir le cas <ArrowRight className="ml-2 w-3 h-3" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>

                </div>

                <div className="mt-8 text-center md:hidden">
                    <Link href="/projets" className="btn-premium btn-premium-secondary text-slate-900 border-slate-200">
                        Voir tout le portfolio
                    </Link>
                </div>

            </div>
        </section>
    );
}
