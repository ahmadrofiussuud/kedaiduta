import { siteData } from '@/data/site';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-32 pb-16 overflow-hidden bg-brand-black">
            {/* Background with video and minimalist elements */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity"
                >
                    <source src="/videos/hero-video.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-brand-black/50"></div>
                <div className="absolute top-1/4 -left-20 w-72 h-72 bg-brand-amber rounded-full blur-[120px] opacity-40" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-white/10 rounded-full blur-[120px] opacity-40" />
            </div>

            <div className="container-custom relative z-10 flex flex-col items-center text-center">
                <span className="text-brand-amber uppercase tracking-[0.3em] text-xs font-semibold mb-6 animate-fade-in">
                    {siteData.brandDetails.name}
                </span>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-brand-white tracking-tight mb-8 leading-tight">
                    {siteData.brandDetails.tagline.split(' ').map((word, i) => (
                        <span key={i} className="block">{word}</span>
                    ))}
                </h1>

                <p className="max-w-xl text-brand-white/70 text-lg md:text-xl font-light leading-relaxed mb-12">
                    {siteData.brandDetails.shortDescription}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
                    <Link href="#location" className="btn-primary bg-brand-white text-brand-black hover:bg-brand-amber hover:text-brand-white border-2 border-transparent hover:border-brand-amber">
                        Kunjungi Kedai
                    </Link>
                    <a href={siteData.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-secondary border-brand-white text-brand-white hover:bg-brand-white hover:text-brand-black">
                        Chat WhatsApp
                    </a>
                </div>

                <div className="mt-16 flex items-center space-x-4">
                    <div className="h-[1px] w-12 bg-brand-white/30"></div>
                    <a href={siteData.contact.instagram} target="_blank" rel="noopener noreferrer" className="text-brand-white/60 hover:text-brand-amber text-sm tracking-widest uppercase transition-colors">
                        Instagram
                    </a>
                    <div className="h-[1px] w-12 bg-brand-white/30"></div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <Link href="#about" aria-label="Scroll down">
                    <svg className="w-6 h-6 text-brand-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </Link>
            </div>
        </section>
    );
}
