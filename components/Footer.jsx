import { siteData } from '@/data/site';
import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-brand-black text-brand-white/50 py-12 border-t border-brand-white/10">
            <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-6">

                <div className="text-center md:text-left">
                    <Link href="/" className="text-xl font-bold tracking-tight text-brand-white inline-block mb-2">
                        {siteData.brandDetails.name}
                    </Link>
                    <p className="text-xs tracking-widest uppercase">
                        {siteData.brandDetails.tagline}
                    </p>
                </div>

                <div className="flex items-center space-x-6">
                    <a href={siteData.contact.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brand-amber transition-colors text-sm">
                        Instagram
                    </a>
                    <a href={siteData.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-brand-amber transition-colors text-sm">
                        WhatsApp
                    </a>
                </div>

                <div className="text-center md:text-right text-xs">
                    <p>&copy; {currentYear} {siteData.brandDetails.name}.</p>
                    <p className="mt-1">All rights reserved.</p>
                </div>

            </div>
        </footer>
    );
}
