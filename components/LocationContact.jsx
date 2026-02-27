import { siteData } from '@/data/site';

export default function LocationContact() {
    return (
        <section id="location" className="py-24 bg-brand-white">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

                    <div className="col-span-1 lg:col-span-5 flex flex-col">
                        <h2 className="text-sm font-bold tracking-widest uppercase text-brand-amber mb-4">
                            Kunjungi Kami
                        </h2>
                        <h3 className="text-3xl md:text-[40px] lg:text-[48px] font-black tracking-tight leading-tight text-brand-black mb-8 lg:mb-10">
                            Mari Menyesap Cerita
                        </h3>

                        <div className="space-y-8 mb-10">
                            <div>
                                <h4 className="text-xs uppercase tracking-widest text-brand-gray mb-2 font-semibold">Alamat</h4>
                                <p className="text-brand-black text-lg font-light leading-relaxed">
                                    {siteData.contact.address}
                                </p>
                            </div>

                            <div>
                                <h4 className="text-xs uppercase tracking-widest text-brand-gray mb-3 font-semibold">Jam Operasional</h4>
                                <div className="bg-brand-black/5 p-4 border-l-4 border-brand-amber text-sm md:text-base">
                                    {siteData.contact.hours.map((line, i) => (
                                        <p key={i} className="text-brand-black font-semibold mb-1 last:mb-0">
                                            {line}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            <a
                                href={siteData.contact.mapsLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary text-center"
                            >
                                Buka di Google Maps
                            </a>
                            <div className="flex flex-col sm:flex-row gap-4 w-full">
                                <a
                                    href={siteData.contact.whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary w-full sm:w-1/2 text-center"
                                >
                                    Chat WhatsApp
                                </a>
                                <a
                                    href={siteData.contact.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary w-full sm:w-1/2 text-center"
                                >
                                    Instagram
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-1 lg:col-span-7 h-[300px] md:h-[400px] lg:h-[520px] w-full bg-brand-black/5 relative grayscale hover:grayscale-0 transition-all duration-700 rounded-xl overflow-hidden shadow-lg">
                        <iframe
                            src={siteData.contact.mapsEmbedUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0"
                            title="Lokasi Kedai Duta"
                        ></iframe>
                    </div>

                </div>
            </div>
        </section>
    );
}
