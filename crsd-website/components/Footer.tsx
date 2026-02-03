import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-950 text-white pt-24 pb-12 font-sans border-t border-slate-900">
            <div className="container-premium">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block relative h-16 w-48">
                            {/* Using brightness to make logo pop on dark bg if needed, or keeping native */}
                            <Image
                                src="/crsdLogo.png"
                                alt="CRSD Logo"
                                fill
                                className="object-contain object-left brightness-0 invert" // White version for footer
                            />
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            Votre partenaire de confiance pour l'intégration de solutions technologiques globales. Infrastructure, Télécoms, Industrie et Smart Building.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="w-10 h-10 bg-slate-900 hover:bg-crsd-orange rounded-full flex items-center justify-center transition-all duration-300 group">
                                <Linkedin size={18} className="text-slate-400 group-hover:text-white" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-900 hover:bg-crsd-orange rounded-full flex items-center justify-center transition-all duration-300 group">
                                <Facebook size={18} className="text-slate-400 group-hover:text-white" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-900 hover:bg-crsd-orange rounded-full flex items-center justify-center transition-all duration-300 group">
                                <Twitter size={18} className="text-slate-400 group-hover:text-white" />
                            </a>
                        </div>
                    </div>

                    {/* Solutions Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white border-b-2 border-crsd-orange inline-block pb-1">Expertises</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-crsd-orange transition-colors">Infrastructure IT</Link></li>
                            <li><Link href="#" className="hover:text-crsd-orange transition-colors">Cybersécurité & Réseaux</Link></li>
                            <li><Link href="#" className="hover:text-crsd-orange transition-colors">Logiciels Métiers (ERP/CRM)</Link></li>
                            <li><Link href="#" className="hover:text-crsd-orange transition-colors">Téléphonie & Fibre</Link></li>
                            <li><Link href="#" className="hover:text-crsd-orange transition-colors">Automatisme Industriel</Link></li>
                            <li><Link href="#" className="hover:text-crsd-orange transition-colors">Smart Building / GTB</Link></li>
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white border-b-2 border-crsd-green inline-block pb-1">Entreprise</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-crsd-green transition-colors">Qui sommes-nous ?</Link></li>
                            <li><Link href="#" className="hover:text-crsd-green transition-colors">Nos réalisations</Link></li>
                            <li><Link href="#" className="hover:text-crsd-green transition-colors">Nos partenaires</Link></li>
                            <li><Link href="#" className="hover:text-crsd-green transition-colors">Carrières</Link></li>
                            <li><Link href="#" className="hover:text-crsd-green transition-colors">Blog & Actualités</Link></li>
                            <li><Link href="#" className="hover:text-crsd-green transition-colors">Contactez-nous</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white inline-block pb-1">Nous contacter</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="text-crsd-orange mt-0.5 flex-shrink-0" />
                                <span>
                                    Abidjan, Côte d'Ivoire<br />
                                    Cocody, Angré 7ème Tranche<br />
                                    Immeuble CRSD
                                </span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-crsd-orange flex-shrink-0" />
                                <span>+225 07 08 09 10 11</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-crsd-orange flex-shrink-0" />
                                <span>contact@crsd.ci</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Copyright Bar */}
                <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
                    <p>© {currentYear} Câblage Réseau Services et Divers (CRSD). Tous droits réservés.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white transition-colors">Mentions légales</Link>
                        <Link href="#" className="hover:text-white transition-colors">Politique de confidentialité</Link>
                        <Link href="#" className="hover:text-white transition-colors">CGV</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
