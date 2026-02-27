import { siteData } from '@/data/site';

export default function About() {
    return (
        <section id="about" className="py-24 bg-brand-white">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-start">

                    <div className="w-full md:w-1/2 flex flex-col items-start">
                        <h2 className="text-sm font-bold tracking-widest uppercase text-brand-amber mb-4">
                            Tentang Kami
                        </h2>
                        <h3 className="text-3xl md:text-5xl font-black tracking-tight leading-tight text-brand-black mb-8">
                            Melting Pot untuk Ide dan Rasa
                        </h3>
                        <p className="text-brand-gray text-lg leading-relaxed mb-8 font-light">
                            {siteData.brandDetails.aboutStory}
                        </p>
                        <div className="h-1 w-24 bg-brand-black"></div>
                    </div>

                    <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mt-8 md:mt-0">
                        {siteData.brandDetails.values.map((value) => (
                            <div key={value.id} className="p-8 bg-white border border-brand-black/5 hover:border-brand-amber shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_32px_rgba(217,119,54,0.1)] transition-all duration-300 rounded-sm flex flex-col justify-center">
                                <h4 className="text-xl font-bold mb-3 text-brand-black">
                                    {value.title}
                                </h4>
                                <p className="text-brand-gray/80 text-sm leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
