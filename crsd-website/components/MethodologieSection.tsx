import { ClipboardList, Settings, RefreshCw } from 'lucide-react';

export default function MethodologieSection() {
    const steps = [
        {
            icon: <ClipboardList className="w-8 h-8 text-gray-600" />,
            title: 'Audit & Conseil',
            description: 'Analyse approfondie de votre infrastructure existante et définition des besoins stratégiques.',
        },
        {
            icon: <Settings className="w-8 h-8 text-gray-600" />,
            title: 'Intégration',
            description: 'Déploiement technique par nos experts certifiés, configuration et tests de performance.',
        },
        {
            icon: <RefreshCw className="w-8 h-8 text-gray-600" />,
            title: 'Maintenance',
            description: 'Support réactif, supervision 24/7 et maintenance préventive pour assurer la continuité.',
        },
    ];

    return (
        <section className="py-24 bg-[#F9FAFB]">
            <div className="container-custom px-6 text-center">
                {/* Section Header */}
                <div className="mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Notre méthodologie
                    </h2>
                    <p className="text-gray-500 text-sm max-w-2xl mx-auto">
                        Un accompagnement de A à Z pour garantir le succès de vos projets.
                    </p>
                </div>

                {/* Timeline Visualization */}
                <div className="relative max-w-5xl mx-auto">

                    {/* Connecting Line (Absolute) */}
                    <div className="hidden md:block absolute top-[50px] left-0 w-full h-[2px] bg-gray-200 -z-0"></div>

                    <div className="grid md:grid-cols-3 gap-12 relative z-10">
                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center">
                                {/* Circle Icon Body */}
                                <div className="w-[100px] h-[100px] bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 mb-8 transition-transform hover:scale-105 duration-300">
                                    {step.icon}
                                </div>

                                <h3 className="text-lg font-bold text-gray-900 mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-gray-500 text-xs leading-relaxed max-w-xs mx-auto px-4">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
