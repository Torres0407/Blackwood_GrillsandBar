
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                      alt="Dark moody luxury rooftop lounge bar" 
                      className="w-full h-full object-cover opacity-60 scale-105 transition-transform duration-[10s]" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWDWdx1kfY6y_TmZcw7i9X4a8IqWYrMGP9AArJtoUGkmBsCA2OfnA7pAI85ezZgfF8oo-7yXldrXmkBep4j17YULhVPAYKGC5dc80F8CUNNlXKVLB0Apgddo2X4QaOoxJRivwFGjWD3dj5xWbtP88nz0z-nKIqvYDyBeiyUbiNhXvxKw75vfX8xSAOxjdUmJQpaZ6ncw4aT8sGFo8CJu6LrZJ7PMJuzcwH7gbY-o5u1fy9u1CWKavEQ-2b4lIM4TWH7bLxuq1Oow"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-background-dark/90 via-background-dark/40 to-background-dark mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
                </div>
                
                <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center animate-fade-in-up">
                    <div className="mb-8 p-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                        <span className="material-symbols-outlined text-primary text-4xl">wine_bar</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] tracking-tight mb-8 max-w-5xl drop-shadow-2xl">
                        A New Standard of <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">Luxury Dining</span>
                    </h1>
                    <div className="flex flex-wrap items-center justify-center gap-4 text-gray-300 text-sm md:text-lg font-bold tracking-widest mb-12 uppercase opacity-80">
                        <span>Grills</span>
                        <span className="text-primary">•</span>
                        <span>Cocktails</span>
                        <span className="text-primary">•</span>
                        <span>Rooftop Vibes</span>
                        <span className="text-primary">•</span>
                        <span>Events</span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-6 w-full justify-center max-w-md mx-auto sm:max-w-none">
                        <button 
                            onClick={() => navigate('/contact')} 
                            className="flex items-center justify-center rounded-xl h-14 px-10 bg-primary hover:bg-red-700 text-white text-lg font-bold transition-all shadow-[0_0_30px_rgba(234,42,51,0.5)] w-full sm:w-auto min-w-[200px] active:scale-95"
                        >
                            Reserve a Table
                        </button>
                        <button 
                            onClick={() => navigate('/menu')} 
                            className="flex items-center justify-center rounded-xl h-14 px-10 bg-white/5 hover:bg-white/10 border border-white/20 backdrop-blur-md text-white text-lg font-bold transition-all w-full sm:w-auto min-w-[200px] group active:scale-95"
                        >
                            <span>View Menu</span>
                            <span className="material-symbols-outlined ml-2 group-hover:translate-x-2 transition-transform text-xl">arrow_forward</span>
                        </button>
                    </div>
                </div>
                
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-white/30 hidden md:block">
                    <span className="material-symbols-outlined text-4xl">keyboard_arrow_down</span>
                </div>
            </section>

            {/* Teaser Section */}
            <section className="w-full bg-[#1c1414] border-y border-border-dark py-24 md:py-32">
                <div className="max-w-[1080px] mx-auto px-6 text-center">
                    <div className="inline-flex items-center justify-center p-3 mb-8 rounded-2xl bg-primary/10 border border-primary/20">
                        <span className="material-symbols-outlined text-primary text-2xl">hotel_class</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8">Stay. Dine. Celebrate.</h2>
                    <p className="text-gray-300 max-w-3xl mx-auto text-xl leading-relaxed mb-12 font-light">
                        Beyond our exquisite grills and rooftop lounge, Blackwood offers a sanctuary of luxury. Experience comfort in our bespoke suites and transform your special moments into unforgettable memories in our premium event spaces.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
                        <button onClick={() => navigate('/contact')} className="flex items-center gap-3 text-white border-b-2 border-primary pb-1 hover:text-primary transition-colors group">
                            <span className="font-bold text-sm uppercase tracking-[0.2em]">Book a Stay</span>
                            <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-2">arrow_forward</span>
                        </button>
                        <span className="hidden sm:inline-block text-gray-700 text-2xl font-thin">/</span>
                        <button onClick={() => navigate('/events')} className="flex items-center gap-3 text-white border-b-2 border-primary pb-1 hover:text-primary transition-colors group">
                            <span className="font-bold text-sm uppercase tracking-[0.2em]">Host an Event</span>
                            <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-2">celebration</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* Experience Grid */}
            <section className="py-24 bg-background-dark relative px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h3 className="text-primary text-xs font-bold uppercase tracking-[0.4em] mb-4">The Experience</h3>
                        <h2 className="text-4xl font-black text-white tracking-tight">Curated for the Exclusive</h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div onClick={() => navigate('/menu')} className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl">
                            <img alt="Gourmet grilled steak" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDh1oTq5V8OnkHkNQcCdwIJi3Sx5nq884cyqAK6Gq_VwXTvXaIpvvIbpBoBiqHlZ13H5muUZNdHmjbWJU1sDWPRFYnwk-7YBdw9yzmwIixhJd3XoX9BMnD3cp1B7KvbNwKjiUROPZDeg2Ufput0bIQLbSiwzmRWpXy08lepsQ7ZgR3th28w9HBTw4aElplLZKmu-vZbFZmG48r0PYJyFQyjHSMQ_M5ebVP1yZKbxqW4N_-_V2912Lbj7Cb0DuJwhByiCgZR11DqNQ"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent flex flex-col justify-end p-10">
                                <h4 className="text-3xl font-black text-white mb-2">Signature Grills</h4>
                                <p className="text-gray-300 text-lg font-light">Experience the smoky perfection of wood-fired meats.</p>
                            </div>
                        </div>
                        <div onClick={() => navigate('/menu')} className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl">
                            <img alt="Exotic colorful cocktails" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbNyC_cVQdICfxyOY-RWfpT5Sxdl072cL2kgTbqLFLjD33784tzoOCXDA3qHBOJrrxwN7PAqJySQOVNVsJNH5Jugos9dh5P7GojErdq7w-Rz5kzO4J7FMy2Ev-ycFYHUnjVk4566or-GDBQY3BCnFrZ7PSYX-aDk11R3zDXJjIGCsb2dlE2YKKnv3x0Xwb092ujmms5RppjkFEUrPNqi-iV419b0WMMYZr36lrUt74dXnybtDV3hcWSRK5gpZlAEbiOFaOMN_NfA"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent flex flex-col justify-end p-10">
                                <h4 className="text-3xl font-black text-white mb-2">Mixology Bar</h4>
                                <p className="text-gray-300 text-lg font-light">Crafted spirits meeting the vibrant pulse of Lagos.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
