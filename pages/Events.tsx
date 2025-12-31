
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { EVENT_SERVICES } from '../constants';

const Events: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <div className="w-full relative">
                <div className="min-h-[600px] flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat relative p-10" 
                     style={{backgroundImage: 'linear-gradient(rgba(24, 17, 17, 0.3) 0%, rgba(24, 17, 17, 0.9) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCRdMSE4J4ApzaaNFyf7HdPJeHpA58-mIhQs0HzEDQFaLOoCj7vGAeivsnbYt0EiTELi9oMhdZmuVuYhvmnyYMpG-dXFM_9GinX2jr_lMOcUNfy_UBl9yP3vCDW0dxSiP-A5uXGwtKPdVm-6WPjWfKyC3YE0dXSx3MXbzR1hZTvix-bDzRvWcj7Z6lrP41rAhqRYsee-jFmodxrV6Qc6VRUalNRm6CZc3yV3LuUKHbuJZvydleovdKEvGhjQS379IdHz0PfA5Q5Vw")'}}>
                    <div className="flex flex-col gap-6 text-center max-w-4xl z-10 animate-fade-in-up">
                        <span className="text-primary font-bold tracking-[0.5em] uppercase text-xs md:text-sm">Exclusive Nightlife</span>
                        <h1 className="text-white text-6xl md:text-8xl font-black leading-tight tracking-tighter">Elevate Your Celebration</h1>
                        <h2 className="text-gray-300 text-lg md:text-2xl font-light leading-relaxed max-w-2xl mx-auto">
                            Experience the premier venue in Ikeja. Where modern African luxury meets the spark of unforgettable nights.
                        </h2>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <section className="py-24 px-6 md:px-12 lg:px-24 bg-background-dark">
                 <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col gap-6 items-center text-center mb-20">
                        <h2 className="text-white tracking-tight text-4xl md:text-6xl font-black leading-tight">Host Unforgettable Moments</h2>
                        <p className="text-text-muted text-xl font-light leading-relaxed max-w-3xl">
                            From intimate cocktail gatherings to grand corporate celebrations, choose the perfect curated setting for your next signature event.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {EVENT_SERVICES.map((service, idx) => (
                            <div key={idx} className={`group flex flex-col gap-6 p-6 rounded-3xl bg-surface-dark border border-border-dark transition-all duration-500 hover:border-primary/50 ${service.featured ? 'md:-translate-y-8 shadow-2xl ring-1 ring-primary/20' : ''}`}>
                                <div className="w-full h-64 bg-center bg-no-repeat bg-cover rounded-2xl overflow-hidden relative shadow-inner">
                                    <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                </div>
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className={`text-2xl font-black leading-normal ${service.featured ? 'text-primary' : 'text-white'}`}>{service.title}</h3>
                                        <span className="material-symbols-outlined text-primary text-3xl">{service.icon}</span>
                                    </div>
                                    <p className="text-text-muted text-base font-light leading-relaxed">{service.description}</p>
                                    <button 
                                        onClick={() => navigate('/contact')}
                                        className="mt-4 flex items-center gap-2 text-white font-bold text-sm uppercase tracking-widest hover:text-primary transition-colors group/btn"
                                    >
                                        <span>Inquire Now</span>
                                        <span className="material-symbols-outlined text-sm transition-transform group-hover/btn:translate-x-2">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* CTA Section */}
            <section className="py-24 bg-surface-darker">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-8">Ready to start planning?</h2>
                    <p className="text-text-muted text-lg mb-12">Contact our events concierge to discuss your custom requirements.</p>
                    <button 
                        onClick={() => navigate('/contact')}
                        className="bg-primary hover:bg-red-700 text-white font-black py-5 px-12 rounded-2xl text-lg uppercase tracking-widest shadow-2xl shadow-primary/30 transition-all active:scale-95"
                    >
                        Send Inquiry
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Events;
