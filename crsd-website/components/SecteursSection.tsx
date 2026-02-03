import Link from 'next/link';
import { Building2, Landmark, Factory, ArrowRight } from 'lucide-react';

export default function SecteursSection() {
    const secteurs = [
        {
            icon: <Building2 className="w-10 h-10 text-blue-600" />,
            title: 'Entreprises',
            excerpt: 'Tertiaire, PME et grands comptes.',
            description: 'Optimisation des réseaux, postes de travail et salles de réunion connectées.',
            borderColor: 'border-blue-600',
            btnColor: 'text-blue-600',
        },
        {
            icon: <Landmark className="w-10 h-10 text-red-500" />,
            title: 'Administrations',
            excerpt: 'Collectivités & Public.',
            description: 'Sécurisation des données et infrastructures critiques pour les services publics.',
            borderColor: 'border-red-500',
            btnColor: 'text-red-500',
        },
        {
            icon: <Factory className="w-10 h-10 text-crsd-orange" />,
            title: 'Industrie',
            excerpt: 'Usines & Logistique.',
            description: 'IT industriel, automatisme et réseaux haute disponibilité en milieux contraints.',
            borderColor: 'border-crsd-orange',
            btnColor: 'text-crsd-orange',
        },
    ];

    return (
        <section className="py-32 bg-crsd-light-gray">
            <div className="container-premium">

                <div className="text-center max-w-2xl mx-auto mb-20">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                        Secteurs d'intervention
                    </h2>
                    <p className="text-slate-500 text-lg leading-relaxed">
                        Nous accompagnons tous les acteurs professionnels dans leur transformation numérique avec des solutions dédiées.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {secteurs.map((secteur, index) => (
                        <div
                            key={index}
                            className={`bg-white p-10 shadow-card hover:shadow-float transition-all duration-300 relative overflow-hidden group border-t-4 ${secteur.borderColor}`}
                        >
                            <div className="mb-8 p-4 bg-slate-50 inline-block rounded-lg group-hover:scale-110 transition-transform duration-300">
                                {secteur.icon}
                            </div>

                            <h3 className="text-2xl font-black text-slate-900 mb-2">
                                {secteur.title}
                            </h3>
                            <span className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
                                {secteur.excerpt}
                            </span>

                            <p className="text-slate-600 leading-relaxed mb-10">
                                {secteur.description}
                            </p>

                            <Link href="#" className={`inline-flex items-center font-bold text-sm uppercase tracking-wider ${secteur.btnColor} group-hover:underline`}>
                                En savoir plus <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
