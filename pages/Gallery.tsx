
import React from 'react';
import { GALLERY_ITEMS } from '../constants';

const Gallery: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Gallery Hero */}
            <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat" 
                     style={{backgroundImage: 'linear-gradient(to bottom, rgba(24, 17, 17, 0.4) 0%, rgba(24, 17, 17, 0.8) 60%, rgba(24, 17, 17, 1) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuA0sVkhPcmxINdQCuPG71iUZyLN2CyuYaDo_I_6K5iUArX8dKoNz-Lf2UUL0LsfZo469APwjKxC_qUxWXpRRP4Kk-6HOmkP6Bqa9B5nWZ5-oIif6FpnJgwt5OiroqrZG1708ugxXD8uoHrFjAYzbkR2WkbIYGaN7hZsiUwdJMApa-hLfyzb5fsBYT6Dtmhxlg1lwIdnBG8eR903xHJguCK9cLLoOlp_lZuoUTRokQ5KFrO2aMlyEi4ZaACOUFxrOtGSOqAmurCDZg")'}}></div>
                <div className="relative z-10 container mx-auto px-6 text-center animate-fade-in-up">
                    <span className="inline-block py-2 px-5 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-black uppercase tracking-[0.4em] mb-6">Visual Experience</span>
                    <h1 className="text-6xl md:text-8xl font-black text-white leading-tight tracking-tighter mb-6 drop-shadow-2xl">The Blackwood<br/>Atmosphere</h1>
                    <p className="text-gray-300 text-xl md:text-2xl font-light max-w-3xl mx-auto leading-relaxed opacity-90">
                        Immerse yourself in the dark luxury of our nightlife. From signature culinary plates to the electric rooftop lounge energy.
                    </p>
                </div>
            </section>

            {/* Masonry Grid */}
            <main className="container mx-auto px-6 md:px-12 lg:px-24 py-20">
                 <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
                    {GALLERY_ITEMS.map((item, idx) => (
                        <div key={idx} className="group relative break-inside-avoid rounded-2xl overflow-hidden cursor-zoom-in shadow-xl hover:shadow-2xl transition-shadow duration-300">
                            <img 
                              className="w-full h-auto object-cover transform transition-transform duration-[1.5s] group-hover:scale-110" 
                              src={item.img} 
                              alt={item.title}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">{item.cat}</span>
                                <h3 className="text-white text-2xl font-black">{item.title}</h3>
                            </div>
                        </div>
                    ))}
                 </div>
            </main>
            
            {/* Instagram CTA */}
            <div className="bg-surface-dark border-t border-border-dark py-16 text-center">
                <h3 className="text-white font-bold text-lg uppercase tracking-widest mb-6">Join the Community</h3>
                <p className="text-text-muted mb-8">Follow our story on social media for daily inspiration and exclusive offers.</p>
                <a href="#" className="inline-flex items-center gap-3 text-primary font-black hover:text-white transition-colors">
                    <span className="material-symbols-outlined">photo_camera</span>
                    <span className="uppercase tracking-widest">@blackwood_grills</span>
                </a>
            </div>
        </div>
    );
};

export default Gallery;
