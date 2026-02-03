'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Search, MapPin, Phone, Mail, Menu, X, Settings, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { label: 'SOLUTIONS', href: '#solutions' },
        { label: 'SERVICES', href: '#services' },
        { label: 'RÉALISATIONS', href: '#realisations' },
        { label: 'PRODUITS', href: '#produits' },
        { label: 'A PROPOS', href: '#apropos' },
        { label: 'CONTACT', href: '#contact' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 font-sans shadow-xl">

            {/* 1. TOP UTILITY BAR - Dark Navy (#0f172a) match exact dark tone */}
            <div className="bg-[#0b1120] text-gray-300 text-[11px] font-bold tracking-wider py-2.5 hidden lg:block">
                <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
                    {/* Left: Contact Info */}
                    <div className="flex items-center space-x-8">
                        <div className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors">
                            <MapPin size={14} className="text-orange-500" fill="currentColor" fillOpacity={0.2} />
                            <span>ABIDJAN, CI</span>
                            <span className="h-3 w-[1px] bg-white/10 ml-8 block"></span>
                        </div>
                        <div className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors">
                            <Phone size={14} className="text-orange-500" fill="currentColor" fillOpacity={0.2} />
                            <span>+225 07 08 09 10 11</span>
                            <span className="h-3 w-[1px] bg-white/10 ml-8 block"></span>
                        </div>
                        <div className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors">
                            <Mail size={14} className="text-orange-500" fill="currentColor" fillOpacity={0.2} />
                            <span>CONTACT@CRSD.CI</span>
                        </div>
                    </div>

                    {/* Right: Client Tools */}
                    <div className="flex items-center space-x-6">
                        <Link href="#" className="hover:text-white uppercase transition-colors">ESPACE CLIENT</Link>
                        <span className="h-3 w-[1px] bg-white/10"></span>
                        <Link href="#" className="hover:text-white uppercase transition-colors">SUPPORT</Link>
                        <div className="ml-4 p-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer">
                            <Settings size={14} className="text-white" />
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. MAIN NAV BAR - White */}
            <div className="bg-white h-24 relative z-40 border-b border-gray-100/50">
                <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center">

                    {/* LOGO AREA */}
                    <div className="w-[280px] shrink-0 border-r border-gray-100 pr-8 mr-8 h-16 flex items-center">
                        <Link href="/" className="relative block w-full h-full">
                            <Image
                                src="/crsdLogo.png"
                                alt="CRSD Logo"
                                fill
                                className="object-contain object-left"
                                priority
                            />
                        </Link>
                    </div>

                    {/* MAIN NAVIGATION */}
                    <nav className="hidden lg:flex flex-1 items-center justify-between">
                        <ul className="flex items-center gap-8 xl:gap-10">
                            {navItems.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="text-[13px] font-black text-slate-700 hover:text-crsd-orange tracking-tight uppercase transition-colors py-2 block"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* RIGHT ACTIONS: Search + CTA */}
                        <div className="flex items-center gap-8">
                            {/* Search Input */}
                            <div className="relative group hidden xl:block">
                                <input
                                    type="text"
                                    placeholder="Recherche..."
                                    className="bg-slate-50 border border-slate-100 text-slate-600 text-sm rounded-sm pl-3 pr-8 py-2 w-40 focus:w-48 focus:outline-none focus:border-crsd-orange/50 transition-all placeholder:text-slate-400"
                                />
                                <Search size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400" />
                            </div>

                            {/* Separator */}
                            <div className="h-8 w-[1px] bg-slate-100 mx-2 hidden xl:block"></div>

                            {/* CTA Button */}
                            <Link
                                href="#contact"
                                className="bg-[#ff6600] text-white text-[11px] font-black uppercase tracking-wider px-6 py-3.5 hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
                            >
                                Demander un devis
                            </Link>
                        </div>
                    </nav>

                    {/* MOBILE TOGGLE */}
                    <div className="lg:hidden flex-1 flex justify-end">
                        <button className="p-2 text-slate-800 bg-slate-50 rounded-md" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                </div>
            </div>

            {/* MOBILE OVERLAY MENU */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 top-[110px] bg-white z-30 overflow-y-auto border-t border-slate-100 pb-20 fade-in cursor-default">
                    <div className="p-6 space-y-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="block text-sm font-black text-slate-800 py-4 border-b border-slate-50 hover:text-crsd-orange hover:pl-2 transition-all flex justify-between items-center"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.label}
                                <ArrowRight size={14} className="text-slate-300" />
                            </Link>
                        ))}
                        <div className="pt-8">
                            <Link
                                href="#contact"
                                className="block w-full text-center bg-[#ff6600] text-white text-xs font-black uppercase tracking-wider px-6 py-4 rounded-sm hover:bg-orange-600 transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Demander un devis
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
