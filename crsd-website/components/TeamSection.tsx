import { Users, Heart, Target, Lightbulb } from 'lucide-react';

const TeamMember = ({ name, role, image, quote }: { name: string, role: string, image: string, quote: string }) => (
    <div className="group relative rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 h-[400px] w-full bg-white">
        {/* Image */}
        <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url(${image})` }}
        />

        {/* Warm Overlay */}
        <div className="absolute inset-0 bg-amber-500/10 mix-blend-overlay pointer-events-none" />

        {/* Gradient Overlay for Text */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 w-full p-8 z-10">
            <div className="h-1 bg-crsd-orange w-12 mb-6 rounded-full" />
            <p className="text-white font-black text-2xl mb-1">{name}</p>
            <p className="text-crsd-orange text-xs font-bold uppercase tracking-widest mb-4">{role}</p>
            <p className="text-slate-300 text-sm italic font-medium border-l border-white/20 pl-4 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 translate-y-4 group-hover:translate-y-0">
                "{quote}"
            </p>
        </div>
    </div>
);

const ValueCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
    <div className="flex flex-col items-start p-8 bg-white rounded-[2rem] shadow-sm border border-slate-200 hover:border-crsd-orange/30 hover:shadow-xl transition-all duration-300 group">
        <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mb-6 text-slate-700 group-hover:bg-crsd-orange group-hover:text-white transition-all duration-300">
            <Icon size={28} strokeWidth={1.5} />
        </div>
        <h3 className="font-black text-slate-900 text-xl mb-3 group-hover:text-crsd-orange transition-colors">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed font-medium">{description}</p>
    </div>
);

export default function TeamSection() {
    return (
        <section className="py-24 md:py-32 bg-slate-50 overflow-hidden relative">
            <div className="absolute inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />

            <div className="container-premium mx-auto px-4 relative z-10">

                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-slate-500 text-xs font-bold uppercase tracking-wider mb-6">
                        <Users size={14} className="text-crsd-orange" />
                        <span>Notre Vision Humaine</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                        Une expertise technique, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-crsd-orange to-amber-500">portée par des humains.</span>
                    </h2>
                    <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        La technologie n'est rien sans les équipes qui la pilotent. Nous sommes vos partenaires de terrain, pragmatiques et engagés.
                    </p>
                </div>

                {/* Values Row */}
                <div className="grid md:grid-cols-3 gap-8 mb-24">
                    <ValueCard
                        icon={Heart}
                        title="Proximité Réelle"
                        description="Pas de plateforme anonyme. Des interlocuteurs identifiés, disponibles et présents physiquement sur vos sites."
                    />
                    <ValueCard
                        icon={Target}
                        title="Pragmatisme"
                        description="Nous ne vendons pas de la 'tech' pour la 'tech'. Nous déployons uniquement ce qui sert votre rentabilité."
                    />
                    <ValueCard
                        icon={Lightbulb}
                        title="Innovation Utile"
                        description="Une veille technologique permanente pour vous proposer des solutions éprouvées, durables et évolutives."
                    />
                </div>

                {/* Team Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    <TeamMember
                        name="Marc Zokouri"
                        role="Directeur technique"
                        image="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800"
                        quote="Notre mission est de rendre la technologie invisible pour qu'elle devienne un simple levier de votre performance."
                    />
                    <TeamMember
                        name="Sarah N'Diaye"
                        role="Cheffe de Projet Déploiement"
                        image="https://images.unsplash.com/photo-1573496359-e36b3c09a741?q=80&w=800"
                        quote="Chaque installation est unique. Nous adaptons nos processus à votre réalité terrain, sans perturber votre activité."
                    />
                    <TeamMember
                        name="Équipe Terrain"
                        role="Intervention & Maintenance"
                        image="https://images.unsplash.com/photo-1581092921461-eab62e97a782?q=80&w=800"
                        quote="Rapidité et propreté d'intervention. Nous laissons les lieux plus propres qu'à notre arrivée. C'est ça le respect."
                    />
                </div>

            </div>
        </section>
    );
}
