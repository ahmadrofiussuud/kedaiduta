import { siteData } from '@/data/site';
import Image from 'next/image';

export default function Gallery() {
    return (
        <section id="gallery" className="py-24 bg-brand-white">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-widest uppercase text-brand-amber mb-4">
                        Galeri
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-black tracking-tight text-brand-black mb-6">
                        Sudut Ruang Berpikir
                    </h3>
                    <p className="text-brand-gray text-base md:text-lg font-light">
                        [Ganti foto di folder public/gallery/ dengan nama file dummy-1.jpg hingga dummy-4.jpg]
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                    {siteData.gallery.map((img, index) => (
                        <div
                            key={img.id}
                            className={`relative bg-brand-black/5 overflow-hidden group ${index === 0 || index === 3 ? 'aspect-[4/3]' : 'aspect-square md:aspect-[4/3]'
                                }`}
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                unoptimized
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-brand-black opacity-10 group-hover:opacity-0 transition-opacity duration-500"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
