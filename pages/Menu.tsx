
import React, { useState, useMemo } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem as MenuItemType } from '../types';
import { useCart } from '../contexts/CartContext';

const MenuItem: React.FC<{ item: MenuItemType }> = ({ item }) => {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        addToCart(item);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="group bg-card-dark hover:bg-card-hover border border-border-dark hover:border-primary/40 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-full shadow-lg">
            <div className="h-56 overflow-hidden relative">
                {item.tag && (
                    <div className="absolute top-4 right-4 z-10 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-white border border-white/10 uppercase tracking-widest">
                        <span>{item.tag}</span>
                    </div>
                )}
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={item.img} alt={item.name} />
            </div>
            <div className="p-6 flex flex-col flex-1 gap-4">
                <div className="flex justify-between items-start gap-4">
                    <h3 className="text-white text-xl font-bold leading-tight group-hover:text-primary transition-colors">{item.name}</h3>
                    <span className="text-primary font-bold text-lg whitespace-nowrap">{item.price}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 flex-1">{item.desc}</p>
                <button 
                    onClick={handleAdd}
                    disabled={added}
                    className={`mt-4 w-full py-3.5 rounded-xl border border-border-dark text-sm font-black transition-all flex items-center justify-center gap-3 group/btn uppercase tracking-widest ${added ? 'bg-green-600 border-green-600 text-white' : 'hover:border-primary/50 hover:bg-primary/10 text-white'}`}
                >
                    <span>{added ? 'Added to Order' : 'Add to Order'}</span>
                    <span className="material-symbols-outlined text-[20px] group-hover/btn:translate-x-2 transition-transform">
                        {added ? 'check_circle' : 'arrow_forward'}
                    </span>
                </button>
            </div>
        </div>
    );
};

const Menu: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<string>('All Items');
    const [searchQuery, setSearchQuery] = useState<string>('');
    
    const categories = ['All Items', 'Grills', 'Mains', 'Cocktails'];

    const filteredItems = useMemo(() => {
        return MENU_ITEMS.filter(item => {
            const matchesFilter = activeFilter === 'All Items' || item.type === activeFilter;
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  item.desc.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesFilter && matchesSearch;
        });
    }, [activeFilter, searchQuery]);

    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow flex flex-col items-center w-full">
                <div className="w-full max-w-7xl px-6 lg:px-8 py-10 flex flex-col gap-10">
                    {/* Header */}
                    <div className="relative min-h-[450px] w-full flex flex-col items-center justify-center bg-cover bg-center rounded-3xl overflow-hidden p-10 group shadow-2xl" 
                         style={{backgroundImage: 'linear-gradient(rgba(24, 17, 17, 0.4) 0%, rgba(24, 17, 17, 0.95) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCcqJaGHL6D2GW2LnlQ0STsG2Fj9tFwb83nbzgTAEaIZcum9jzVy8DzkgbeWLuuJgu6WVyTpyBybPr7X67xLaZklSgWEQ1rQW-yhSALYJVSPz9ah_j4xKaZtwOgdvpJX81-1600HDCofmVYpb6s70jb96u8_Yxb685uqb1fW7png2O9ej01wsysY_J4QFMR3PlKh00I80d7mvOyYZZtZCSdgcvQP4lqe4MXiPmNqwPKsE-aG5dOIVkCGwjf-CKzGrxRc6SsSEXPcw")'}}>
                        <div className="relative z-10 flex flex-col gap-4 text-center max-w-3xl animate-fade-in-up">
                            <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs">Exquisite Dining</span>
                            <h1 className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tighter mb-4 drop-shadow-2xl">The Blackwood Menu</h1>
                            <p className="text-gray-200 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
                                A curated selection of premium wood-fired grills, luxurious mains, and artisanal signature cocktails inspired by the vibrant energy of Lagos.
                            </p>
                        </div>
                    </div>
                    
                    {/* Controls Bar */}
                    <div className="flex flex-col md:flex-row gap-8 justify-between items-center sticky top-[75px] z-40 bg-background-dark/95 backdrop-blur-md py-6 border-b border-border-dark -mx-6 px-6 md:mx-0 md:static md:bg-transparent md:border-none">
                        <div className="w-full md:w-auto overflow-x-auto no-scrollbar pb-2 md:pb-0">
                            <div className="flex gap-3 min-w-max">
                                {categories.map(cat => (
                                    <button 
                                        key={cat}
                                        onClick={() => setActiveFilter(cat)}
                                        className={`px-8 py-3 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-300 ${activeFilter === cat ? 'bg-primary text-white shadow-xl shadow-primary/30 active:scale-95' : 'bg-surface-dark text-text-muted hover:text-white hover:bg-card-hover'}`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="w-full md:w-80">
                            <div className="relative group">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-text-muted group-focus-within:text-primary transition-colors">search</span>
                                <input 
                                    className="w-full bg-surface-dark border border-border-dark rounded-xl py-3.5 pl-12 pr-4 text-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-600 outline-none" 
                                    placeholder="Search delicacies..." 
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Menu Content */}
                    {filteredItems.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                            {filteredItems.map(item => <MenuItem key={item.id} item={item} />)}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-40 gap-6">
                            <span className="material-symbols-outlined text-7xl text-gray-700">restaurant</span>
                            <h3 className="text-2xl font-bold text-gray-500">No matching items found</h3>
                            <button onClick={() => {setActiveFilter('All Items'); setSearchQuery('');}} className="text-primary font-bold hover:underline">Clear all filters</button>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Menu;
