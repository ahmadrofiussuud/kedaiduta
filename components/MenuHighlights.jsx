'use client';

import { useState } from 'react';
import { siteData } from '@/data/site';
import Link from 'next/link';

export default function MenuHighlights() {
    const [showAll, setShowAll] = useState(false);
    const displayedMenu = showAll ? siteData.menuHighlights : siteData.menuHighlights.slice(0, 6);

    return (
        <section id="menu" className="py-24 bg-brand-black text-brand-white">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-sm font-bold tracking-widest uppercase text-brand-amber mb-4">
                            Sajian Utama
                        </h2>
                        <h3 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                            Kurasi Rasa untuk Temani Harimu
                        </h3>
                    </div>
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="btn-secondary border-brand-white text-brand-white hover:bg-brand-white hover:text-brand-black shrink-0"
                    >
                        {showAll ? "Tutup Sebagian Menu" : "Lihat Menu Lengkap"}
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 transition-all duration-500">
                    {displayedMenu.map((item) => (
                        <div key={item.id} className="group cursor-default hover:-translate-y-1 transition-transform duration-300">
                            <div className="flex justify-between items-baseline mb-2 border-b border-brand-white/20 pb-2 group-hover:border-brand-amber transition-colors">
                                <h4 className="text-xl font-bold tracking-wide group-hover:text-brand-amber transition-colors">
                                    {item.name}
                                </h4>
                                <span className="text-sm font-medium opacity-80 shrink-0 ml-4 font-mono">
                                    {item.price}
                                </span>
                            </div>
                            <p className="text-xs uppercase tracking-widest text-brand-white/50 mb-3 font-semibold">
                                {item.category}
                            </p>
                            <p className="text-brand-white/70 text-sm font-light leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {!showAll && siteData.menuHighlights.length > 6 && (
                    <div className="mt-16 text-center lg:hidden">
                        <button
                            onClick={() => setShowAll(true)}
                            className="text-brand-amber underline hover:text-brand-white transition-colors"
                        >
                            Tampilkan Semua Menu
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
