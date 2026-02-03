import Link from 'next/link';
import { ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative min-h-[90vh] w-full flex items-center overflow-hidden pt-32 pb-24 bg-[#0b1120]">

            {/* BACKGROUND LAYER - Simplified & Premium */}
            {/* BACKGROUND LAYER - Simplified & Premium Grid */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none bg-[#0b1120]">
                {/* Dark Tech Grid - Increased Opacity */}
                <div className="absolute h-full w-full bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

                {/* Subtle tech hint image - Very low opacity */}
                <div
                    className="absolute inset-0 bg-cover bg-center grayscale opacity-[0.03] mix-blend-overlay scale-110"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000')" // Tech/Network image
                    }}
                />

                {/* Ambient Light Source */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-crsd-orange/5 rounded-full blur-[100px] opacity-20 transform -translate-x-1/2 translate-y-1/2" />
            </div>

            {/* CONTENT LAYER */}
            <div className="relative z-20 container-premium flex items-center h-full">
                <div className="max-w-5xl mx-auto md:mx-0">

                    {/* PRE-TITLE BADGE - Minimalist */}
                    <div className="inline-flex items-center gap-2 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
                        <span className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">Expertise Certifiée</span>
                    </div>

                    {/* HEADLINE - Clean Hierarchy */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100">
                        Des infrastructures IT <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">fiables & sécurisées</span><br />
                        <span className="text-slate-500 font-bold block mt-2 text-3xl md:text-5xl lg:text-6xl tracking-normal">pour une croissance sereine.</span>
                    </h1>

                    {/* DESCRIPTION - One Sentence, Impactful */}
                    <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                        Le partenaire stratégique pour la modernisation, la sécurisation et la maintenance de vos actifs technologiques critiques.
                    </p>

                    {/* CTA AREA - Clear Priority */}
                    <div className="flex flex-col sm:flex-row gap-8 items-center animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">

                        {/* Primary Button */}
                        <Link
                            href="#contact"
                            className="btn-premium bg-crsd-orange text-white text-sm md:text-base px-10 py-5 rounded-md font-bold uppercase tracking-wider hover:bg-orange-600 hover:scale-105 transition-all shadow-[0_20px_40px_-15px_rgba(255,102,0,0.3)]"
                        >
                            Demander un audit gratuit
                        </Link>

                        {/* Secondary Link */}
                        <Link
                            href="#realisations"
                            className="group flex items-center text-slate-400 hover:text-white font-semibold text-sm uppercase tracking-widest transition-colors"
                        >
                            Voir nos réalisations
                            <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform text-crsd-orange" />
                        </Link>
                    </div>

                    {/* FOOTER TRUST - Minimalist Line */}
                    <div className="mt-20 pt-8 border-t border-white/5 flex flex-wrap gap-8 md:gap-16 opacity-60 animate-in fade-in zoom-in duration-1000 delay-500">
                        <div className="flex items-center text-slate-400 text-xs font-bold uppercase tracking-wider">
                            <ShieldCheck size={18} className="text-emerald-500 mr-3" />
                            <span>Cybersécurité Avancée</span>
                        </div>
                        <div className="flex items-center text-slate-400 text-xs font-bold uppercase tracking-wider">
                            <CheckCircle size={18} className="text-blue-500 mr-3" />
                            <span>Support Technique 24/7</span>
                        </div>
                        <div className="flex items-center text-slate-400 text-xs font-bold uppercase tracking-wider">
                            <CheckCircle size={18} className="text-purple-500 mr-3" />
                            <span>Intervention sur site</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
