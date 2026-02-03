import Link from 'next/link';
import { Network, Server, Database, Shield, Globe, Cpu } from 'lucide-react';

export default function PartnersSection() {
    return (
        <div className="w-full bg-slate-50 py-16 md:py-24 border-b border-gray-100/50 relative overflow-hidden">
            <div className="absolute inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />
            <div className="container-premium relative z-10">
                <p className="text-center text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-12">
                    Ils nous font confiance pour leur infrastructure
                </p>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 hover:opacity-100 transition-all duration-500 grayscale hover:grayscale-0">

                    {/* Placeholder Stylized Logos - Using text with specific fonts/weights to mimic logos */}
                    <div className="flex items-center gap-2 group cursor-default">
                        <Network size={32} className="text-blue-600 mb-1" />
                        <span className="text-2xl font-black text-slate-800 tracking-tighter">CISCO</span>
                    </div>

                    <div className="flex items-center gap-2 group cursor-default">
                        <span className="text-3xl font-bold text-slate-800 italic font-serif">Legrand</span>
                    </div>

                    <div className="flex items-center gap-2 group cursor-default">
                        <div className="grid grid-cols-2 gap-1">
                            <div className="w-2 h-2 bg-orange-500 rounded-sm"></div>
                            <div className="w-2 h-2 bg-green-500 rounded-sm"></div>
                            <div className="w-2 h-2 bg-blue-500 rounded-sm"></div>
                            <div className="w-2 h-2 bg-yellow-500 rounded-sm"></div>
                        </div>
                        <span className="text-2xl font-bold text-slate-700">Microsoft</span>
                    </div>

                    <div className="flex items-center gap-2 group cursor-default">
                        <Shield size={28} className="text-red-600" />
                        <span className="text-2xl font-black text-red-600 tracking-tight">Fortinet</span>
                    </div>

                    <div className="flex items-center gap-2 group cursor-default">
                        <Database size={28} className="text-red-700" />
                        <span className="text-2xl font-bold text-slate-800 tracking-widest font-mono">ORACLE</span>
                    </div>

                    <div className="flex items-center gap-2 group cursor-default">
                        <div className="w-8 h-8 rounded-full border-[3px] border-blue-700 flex items-center justify-center">
                            <span className="font-bold text-blue-700 text-xs">D</span>
                        </div>
                        <span className="text-2xl font-bold text-slate-800">DELL</span>
                    </div>

                </div>
            </div>
        </div>
    );
}
