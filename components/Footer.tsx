
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => (
    <footer className="w-full border-t border-border-dark bg-[#0c0808] py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="flex flex-col gap-6">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                     <Logo />
                </div>
                <p className="text-text-muted text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                    Experience modern African luxury dining and the finest grills in the heart of Ikeja. Elevating Lagos nightlife since 2024.
                </p>
                <div className="flex gap-4 justify-center md:justify-start">
                    <a className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all" href="#"><i className="material-symbols-outlined">public</i></a>
                    <a className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all" href="#"><i className="material-symbols-outlined">photo_camera</i></a>
                </div>
            </div>
            
            <div className="flex flex-col gap-4">
                <h5 className="text-white font-bold text-lg uppercase tracking-wider">Location</h5>
                <p className="text-gray-400 text-sm leading-relaxed">
                    14 Isaac John Street,<br/>
                    Ikeja GRA, Lagos, Nigeria
                </p>
                <div className="mt-2 overflow-hidden rounded-xl border border-border-dark">
                    <img 
                      className="w-full h-32 object-cover opacity-60 hover:opacity-100 transition-opacity" 
                      alt="Map view of Lagos" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqu2_UaYp476EfqM36kxdkQQ5wM74hG_C27i-FkiZLGyYYA-visUg14dh8y64fvdgRmLrggHjzxbn4FF_69vDWPNc4-AOAiFqw5nDtSy3R91Eou38n0IPhU_PqxSsU7WYnY2EHhDJOb8M06CkyAQ6CAGugYahmtlrFBh96ZGbs0Xn6U8ROJZuurP1pYKJcU6FxeGBal-ILI9lI7u7cn6__hHjsqofVnrK9E1uZy4KTuwj2z4kkyaFgPfifNHlBWCibotLkn5nhdQ"
                    />
                </div>
            </div>
            
            <div className="flex flex-col gap-4">
                <h5 className="text-white font-bold text-lg uppercase tracking-wider">Opening Hours</h5>
                <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-400">Mon - Thu</span>
                        <span className="text-white font-medium">12 PM - 11 PM</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-400">Fri - Sun</span>
                        <span className="text-white font-medium">12 PM - 2 AM</span>
                    </div>
                    <p className="text-primary text-xs font-bold mt-2 uppercase tracking-tighter">* Rooftop remains open until last call</p>
                </div>
            </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-border-dark/50 mt-16 pt-8 text-center text-gray-600 text-xs">
            © 2024 Blackwood Grills & Bar. Designed for exclusivity.
        </div>
    </footer>
);

export default Footer;
