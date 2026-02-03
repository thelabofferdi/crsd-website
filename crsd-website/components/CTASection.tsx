import Link from 'next/link';
import { ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';

export default function CTASection() {
    return (
        <section className="relative py-24 overflow-hidden bg-[#0b1120]">

            {/* Background Effects - Dark Grid */}
            <div className="absolute inset-0 top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl z-0 pointer-events-none">
                <div className="absolute inset-0 h-full w-full bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-crsd-orange/10 rounded-full blur-3xl opacity-30 mix-blend-screen" />
            </div>

            <div className="container-premium px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-slate-300 text-xs font-bold uppercase tracking-widest">Audit offert pour toute nouvelle installation</span>
                    </div>

                    {/* Title */}
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
                        Prêt à sécuriser <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-crsd-orange to-amber-500">votre avenir numérique ?</span>
                    </h2>

                    {/* Description */}
                    <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Ne laissez pas une infrastructure obsolète ralentir votre croissance. Nos experts sont prêts à intervenir.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <Link href="#contact" className="btn-premium bg-crsd-orange text-white px-10 py-5 rounded-md text-sm font-black uppercase tracking-wider hover:bg-orange-600 shadow-[0_10px_30px_-10px_rgba(255,102,0,0.4)] hover:shadow-orange-500/50 hover:-translate-y-1 transition-all duration-300">
                            Demander un audit gratuit
                        </Link>
                        <Link href="#realisations" className="group flex items-center text-slate-400 hover:text-white font-bold text-sm uppercase tracking-widest transition-colors px-6 py-4">
                            Voir nos réalisations <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform text-crsd-orange" />
                        </Link>
                    </div>

                    {/* Trust indicators */}
                    <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70">
                        <div className="flex items-center space-x-4 group hover:opacity-100 transition-opacity cursor-default">
                            <ShieldCheck className="w-8 h-8 text-green-500" />
                            <span className="text-slate-300 text-sm md:text-base font-bold uppercase tracking-wider">Certifié Cyber-Sec</span>
                        </div>
                        <div className="flex items-center space-x-4 group hover:opacity-100 transition-opacity cursor-default">
                            <CheckCircle className="w-8 h-8 text-blue-500" />
                            <span className="text-slate-300 text-sm md:text-base font-bold uppercase tracking-wider">Intervention 24/7</span>
                        </div>
                        <div className="flex items-center space-x-4 group hover:opacity-100 transition-opacity cursor-default">
                            <div className="flex items-center -space-x-1">
                                <span className="text-amber-500 text-2xl">★</span>
                                <span className="text-amber-500 text-2xl">★</span>
                                <span className="text-amber-500 text-2xl">★</span>
                                <span className="text-amber-500 text-2xl">★</span>
                                <span className="text-amber-500 text-2xl">★</span>
                            </div>
                            <span className="text-slate-300 text-sm md:text-base font-bold uppercase tracking-wider"> Satisfaction Client</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
