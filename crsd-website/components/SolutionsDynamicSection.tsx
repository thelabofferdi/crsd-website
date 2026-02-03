import Link from 'next/link';
import { ArrowRight, ShieldCheck, Server, Database, Wifi, Factory, Zap, Activity, Layers, PenTool } from 'lucide-react';

// 🟥 Card Feature - For Strategic Pillars (Infra, Cyber, Smart, Logiciels)
// Image background + overlay. Used for 2/3 and 1/3 blocks.
const CardFeature = ({ title, subtitle, image, link, className = "", size = "large" }: { title: string, subtitle: string, image: string, link: string, className?: string, size?: "large" | "medium" }) => (
    <Link href={link} className={`group relative rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 w-full shrink-0 flex flex-col justify-end ${className} ${size === 'large' ? 'min-h-[400px] md:min-h-[500px]' : 'min-h-[350px] md:min-h-[500px]'}`}>
        {/* Background Image */}
        <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url(${image})` }}
        />
        {/* Overlay - Gradient darker at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-slate-900/10 opacity-90 group-hover:opacity-80 transition-opacity" />

        {/* Content */}
        <div className="relative z-10 p-8 md:p-10">
            <div className="bg-crsd-orange/90 backdrop-blur-sm text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-4 rounded-sm inline-block shadow-lg">
                Expertise
            </div>
            <h3 className="text-2xl md:text-4xl font-black text-white mb-3 leading-tight drop-shadow-lg">
                {title}
            </h3>
            <p className="text-slate-200 font-medium text-sm md:text-base leading-relaxed mb-6 max-w-lg border-l-2 border-crsd-orange pl-4 line-clamp-3">
                {subtitle}
            </p>

            <div className="flex items-center text-white font-bold text-xs uppercase tracking-wider group-hover:gap-2 transition-all">
                Découvrir l'offre <ArrowRight className="ml-2 w-4 h-4 text-crsd-orange" />
            </div>
        </div>
    </Link>
);

// 🟧 Card Service - For Core Services (Audit, Integration, Maintenance)
// Clean, white/light grey, icon-focused.
const CardService = ({ title, description, icon: Icon, link, className = "" }: { title: string, description: string, icon: any, link: string, className?: string }) => (
    <Link href={link} className={`group bg-white hover:bg-slate-50 rounded-[2rem] p-8 border border-slate-200 hover:border-crsd-orange/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full min-w-[280px] md:min-w-0 snap-center relative overflow-hidden ${className}`}>

        {/* Subtle Orange Accent on Top (Optional visual anchor) */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-crsd-orange/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />

        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-slate-700 group-hover:bg-crsd-orange group-hover:text-white transition-all duration-300 shadow-sm border border-slate-100 relative z-10">
            <Icon size={32} strokeWidth={1.5} />
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-crsd-orange transition-colors relative z-10">
            {title}
        </h3>

        <p className="text-slate-500 text-sm leading-relaxed grow relative z-10">
            {description}
        </p>

        <div className="mt-8 flex items-center text-slate-400 font-bold text-xs uppercase tracking-wider group-hover:text-slate-900 transition-colors relative z-10 pt-4 border-t border-slate-50 group-hover:border-slate-200">
            En savoir plus <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </div>
    </Link>
);


export default function SolutionsDynamicSection() {
    return (
        <section className="py-24 md:py-32 bg-white relative overflow-hidden" id="solutions">
            <div className="absolute inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />

            <div className="container-premium relative z-10">

                {/* Section Intro */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 max-w-full px-4 md:px-0">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 text-crsd-orange font-bold uppercase tracking-widest text-xs mb-4">
                            <Layers size={14} />
                            <span>Architecture de services</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
                            Une expertise globale <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-crsd-orange to-amber-600">pour votre infrastructure.</span>
                        </h2>
                        <p className="text-slate-600 text-lg md:text-xl max-w-2xl leading-relaxed">
                            De la conception à la maintenance, nous maitrisons toute la chaîne de valeur de vos projets technologiques.
                        </p>
                    </div>
                </div>

                {/* BENTO GRID */}
                <div className="flex flex-col gap-6 md:grid md:grid-cols-12 md:auto-rows-auto">

                    {/* --- ROW 1: Infrastructure (2/3) + Cybersecurity (1/3) --- */}
                    <CardFeature
                        title="Infrastructure IT"
                        subtitle="Réseaux haute performance, serveurs, stockage et virtualisation. Le socle invisible et robuste de votre activité."
                        image="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200"
                        link="#infra"
                        className="md:col-span-8"
                        size="large"
                    />
                    <CardFeature
                        title="Cybersécurité"
                        subtitle="Protection périmétrique, contrôle d'accès et sécurisation des données critiques."
                        image="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=1200"
                        link="#cyber"
                        className="md:col-span-4"
                        size="medium"
                    />

                    {/* --- ROW 2: Services (3 columns) --- */}
                    <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <CardService
                            title="Audit & Conseil"
                            description="Analyse technique approfondie et schémas directeurs pour aligner l'IT sur vos enjeux business."
                            icon={Activity}
                            link="#audit"
                        />
                        <CardService
                            title="Intégration"
                            description="Déploiement clé en main de vos solutions matérielles et logicielles par nos experts certifiés."
                            icon={Server}
                            link="#integration"
                        />
                        <CardService
                            title="Maintenance"
                            description="Maintien en conditions opérationnelles (MCO) et support réactif avec SLA garantis."
                            icon={Zap}
                            link="#maintenance"
                        />
                    </div>

                    {/* --- ROW 3: Smart Building (2/3) + Logiciels (1/3) --- */}
                    <CardFeature
                        title="Smart Building & Industrie"
                        subtitle="Connectez vos bâtiments et lignes de production. GTB, IoT et efficacité énergétique intelligente."
                        image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200"
                        link="#smart"
                        className="md:col-span-8"
                        size="large"
                    />
                    <CardFeature
                        title="Logiciels Métiers"
                        subtitle="ERP, CRM et solutions de gestion sur mesure pour digitaliser vos processus."
                        image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200"
                        link="#logiciels"
                        className="md:col-span-4"
                        size="medium"
                    />

                </div>
            </div>
        </section>
    );
}
