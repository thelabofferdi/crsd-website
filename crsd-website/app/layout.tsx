import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'CRSD - Solutions Globales & Connectées',
    description: 'Intégrateur expert en IT, Télécoms, Industrie et Smart Building en Côte d\'Ivoire.',
    icons: {
        icon: '/crsdLogo.ico',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fr" className="scroll-smooth">
            <body className={inter.className}>
                {children}
            </body>
        </html>
    );
}
