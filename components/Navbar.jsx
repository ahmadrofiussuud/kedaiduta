'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { siteData } from '@/data/site';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Tentang', href: '#about' },
        { name: 'Menu', href: '#menu' },
        { name: 'Galeri', href: '#gallery' },
        { name: 'Acara', href: '#events' },
        { name: 'Lokasi', href: '#location' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
            <div className="container-custom flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 text-xl font-bold tracking-tight text-brand-black">
                    <img src="/images/logo-transparent.png" alt="Kedai Duta Logo" className="h-[44px] w-auto object-contain" />
                    {siteData.brandDetails.name}
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8 items-center">
                    {navLinks.map((link) => (
                        <Link key={link.name} href={link.href} className="text-sm font-medium text-brand-black/80 hover:text-brand-amber transition-colors">
                            {link.name}
                        </Link>
                    ))}
                    <a href={siteData.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs py-2 px-4 rounded-none">
                        RSVP
                    </a>
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden text-brand-black focus:outline-none"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle Menu"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-brand-black/10 flex flex-col items-center py-6 space-y-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-base font-medium text-brand-black hover:text-brand-amber transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a href={siteData.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary w-11/12 mt-4">
                        RSVP WhatsApp
                    </a>
                </div>
            )}
        </nav>
    );
}
