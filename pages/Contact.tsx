
import React from 'react';

const Contact: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Contact Hero */}
            <div className="relative w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-transparent z-10"></div>
                <div className="flex min-h-[500px] flex-col items-center justify-center gap-6 bg-cover bg-center bg-no-repeat p-10 relative" 
                     style={{backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuC0ZaEw8gEuPavyAZO9Xi2TEIuKikZtnjkpKU160Cjmi575oRBB8KvpZnenNrXOyB7jMZZ3Evt3BU6nomMXJuQgVPfOO8LlYx0lYHNn_UDjg6BJu4IAjw47vckaEBZPx_v174sL4-IFiZnI9nkLtOvWhvyvweL6pwAT4BmA_7Bik3fXrSGVVLUjOlLdQ-C6khbMNh2-I4cU4JKzkg21oyi_YvNSRZ38GRQ0Z3OEcHp7OJe0TKm7Tsu_fprUQR6BNCbJQ2ug8p0QaQ")'}}>
                    <div className="relative z-20 flex flex-col items-center gap-4 text-center max-w-3xl px-6 animate-fade-in-up">
                        <span className="text-primary font-bold tracking-[0.5em] uppercase text-xs">Stay Connected</span>
                        <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tighter text-white">Visit Us</h1>
                        <h2 className="text-xl font-light leading-relaxed text-gray-200">
                            Experience the pinnacle of Ikeja nightlife. Taste the luxury, feel the vibe, and join the elite.
                        </h2>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <main className="relative z-20 -mt-24 px-6 pb-24 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-7xl">
                    <div className="overflow-hidden rounded-3xl bg-surface-dark border border-border-dark shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]">
                        <div className="grid lg:grid-cols-2">
                            {/* Contact Info */}
                            <div className="flex flex-col justify-center p-10 sm:p-16 lg:p-20 gap-12">
                                <div>
                                    <h2 className="mb-6 text-4xl font-black tracking-tight text-white uppercase">Get in Touch</h2>
                                    <p className="text-text-muted text-lg font-light leading-relaxed">Reach out to reserve your exclusive experience or make general inquiries about our space.</p>
                                </div>
                                <div className="flex flex-col gap-10">
                                    <div className="flex gap-6 group cursor-default">
                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface-darker border border-border-dark text-primary group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(234,42,51,0.2)] transition-all">
                                            <span className="material-symbols-outlined text-3xl">location_on</span>
                                        </div>
                                        <div>
                                            <h3 className="mb-2 text-xl font-bold text-white uppercase tracking-wider">Location</h3>
                                            <p className="text-gray-400 font-light">14 Isaac John Street, Ikeja GRA, Lagos, Nigeria</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-6 group">
                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface-darker border border-border-dark text-primary group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(234,42,51,0.2)] transition-all">
                                            <span className="material-symbols-outlined text-3xl">call</span>
                                        </div>
                                        <div>
                                            <h3 className="mb-2 text-xl font-bold text-white uppercase tracking-wider">Contact</h3>
                                            <a className="text-gray-400 font-light hover:text-primary transition-colors block" href="tel:+2348123456789">+234 812 345 6789</a>
                                            <p className="text-sm text-gray-500 mt-2 font-medium">Daily Concierge: 12pm - Late</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Visual Map/Brand */}
                            <div className="relative min-h-[450px] w-full bg-surface-darker lg:min-h-full">
                                <div className="absolute inset-0 grayscale contrast-[1.2] brightness-[0.6]">
                                    <div className="h-full w-full bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBnq15B05o3HFOxwD6y6klFeOoI3sY9VJo6Ud0WEyzbK3cEX2Mj1JtmchtqJxDeSPZNsGboa_fUSZdUubkHidjFooudDYhJz6Zh4Wq6gbxzakU0zcyjPFk86umwoB77eu5TcvL3duG3gq45aVAWlGDUiEko6gF9U1GQpq-Rskp87fOXMAqoa8VkukIXG8iwmQ3w1LWu-Y6Ri8bHMLNdR-GWz9xxc9beDTLGieBH33cw4BPrzYaVIMjN4lfrJkZEt4HsSnwuJOmSgg")'}}></div>
                                    <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                                </div>
                                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-[0_0_40px_rgba(234,42,51,0.6)] animate-pulse">
                                        <span className="material-symbols-outlined text-white text-3xl">storefront</span>
                                        <div className="absolute -bottom-2 h-4 w-4 rotate-45 bg-primary"></div>
                                    </div>
                                    <div className="mt-6 rounded-full bg-black/90 px-6 py-2 text-xs font-black uppercase tracking-widest text-white shadow-2xl backdrop-blur-md border border-white/10">Blackwood Grills</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Reservation Form */}
                    <div className="mt-20 bg-surface-dark border border-border-dark p-8 md:p-16 rounded-[2.5rem] shadow-2xl">
                        <div className="text-center mb-12">
                            <h2 className="text-white text-4xl font-black mb-4 uppercase tracking-tighter">Secure Your Experience</h2>
                            <p className="text-text-muted text-lg font-light">Complete the form below to request an exclusive reservation.</p>
                        </div>
                        <form className="flex flex-col gap-8 max-w-5xl mx-auto" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <label className="flex flex-col flex-1">
                                    <span className="text-white text-sm font-bold pb-3 uppercase tracking-widest">Full Name</span>
                                    <input className="flex w-full rounded-2xl text-white border border-border-dark bg-surface-darker focus:border-primary focus:ring-4 focus:ring-primary/10 h-16 px-6 transition-all outline-none" placeholder="Enter your name" type="text"/>
                                </label>
                                <label className="flex flex-col flex-1">
                                    <span className="text-white text-sm font-bold pb-3 uppercase tracking-widest">Phone Number</span>
                                    <input className="flex w-full rounded-2xl text-white border border-border-dark bg-surface-darker focus:border-primary focus:ring-4 focus:ring-primary/10 h-16 px-6 transition-all outline-none" placeholder="+234..." type="tel"/>
                                </label>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <label className="flex flex-col flex-1">
                                    <span className="text-white text-sm font-bold pb-3 uppercase tracking-widest">Date</span>
                                    <input className="flex w-full rounded-2xl text-white border border-border-dark bg-surface-darker focus:border-primary focus:ring-4 focus:ring-primary/10 h-16 px-6 transition-all [color-scheme:dark] outline-none" type="date"/>
                                </label>
                                <label className="flex flex-col flex-1">
                                    <span className="text-white text-sm font-bold pb-3 uppercase tracking-widest">Time</span>
                                    <select className="flex w-full rounded-2xl text-white border border-border-dark bg-surface-darker focus:border-primary focus:ring-4 focus:ring-primary/10 h-16 px-6 transition-all outline-none">
                                        <option>7:00 PM</option>
                                        <option>8:00 PM</option>
                                        <option>9:00 PM</option>
                                        <option>10:00 PM</option>
                                    </select>
                                </label>
                                <label className="flex flex-col flex-1">
                                    <span className="text-white text-sm font-bold pb-3 uppercase tracking-widest">Guests</span>
                                    <select className="flex w-full rounded-2xl text-white border border-border-dark bg-surface-darker focus:border-primary focus:ring-4 focus:ring-primary/10 h-16 px-6 transition-all outline-none">
                                        <option>2 People</option>
                                        <option>4 People</option>
                                        <option>6 People</option>
                                        <option>Large Party (10+)</option>
                                    </select>
                                </label>
                            </div>
                            <button 
                                className="mt-6 w-full cursor-pointer flex items-center justify-center rounded-2xl h-16 px-10 bg-primary hover:bg-red-700 transition-all text-white text-lg font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 active:scale-95" 
                                type="submit"
                            >
                                Confirm Reservation
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Contact;
