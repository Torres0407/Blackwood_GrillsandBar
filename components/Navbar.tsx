
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useCart } from '../contexts/CartContext';

interface NavbarProps {
    onCartClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCartClick }) => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { totalItems } = useCart();

    const links = [
        { name: 'Home', path: '/' },
        { name: 'Menu', path: '/menu' },
        { name: 'Events', path: '/events' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <header className="sticky top-0 z-50 bg-background-dark/95 backdrop-blur-md border-b border-border-dark px-6 lg:px-10 py-3 w-full">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" onClick={() => setIsOpen(false)}>
                    <Logo />
                </Link>
                
                {/* Desktop Nav */}
                <div className="hidden md:flex flex-1 justify-end gap-6 lg:gap-8 items-center">
                    <nav className="flex items-center gap-6 lg:gap-8">
                        {links.map((link) => (
                            <Link 
                                key={link.name}
                                to={link.path}
                                className={`${isActive(link.path) ? 'text-white border-b-2 border-primary pb-0.5 font-bold' : 'text-white/80 hover:text-white font-medium'} text-sm transition-all duration-200`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4 border-l border-border-dark pl-6">
                        <button 
                            onClick={onCartClick}
                            className="relative flex items-center justify-center text-white hover:text-primary transition-colors group"
                        >
                            <span className="material-symbols-outlined text-2xl">shopping_basket</span>
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                                    {totalItems}
                                </span>
                            )}
                        </button>
                        <button 
                            onClick={() => navigate('/contact')}
                            className="flex cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-primary hover:bg-red-600 transition-colors text-white text-sm font-bold tracking-wide shadow-lg shadow-primary/20"
                        >
                            Book a Table
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Actions */}
                <div className="md:hidden flex items-center gap-4">
                     <button 
                        onClick={onCartClick}
                        className="relative text-white"
                    >
                        <span className="material-symbols-outlined text-2xl">shopping_basket</span>
                        {totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                                {totalItems}
                            </span>
                        )}
                    </button>
                    <div className="text-white" onClick={() => setIsOpen(!isOpen)}>
                        <span className="material-symbols-outlined text-3xl cursor-pointer">
                            {isOpen ? 'close' : 'menu'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-background-dark border-b border-border-dark px-6 py-6 flex flex-col gap-4 shadow-2xl transition-all duration-300">
                     {links.map((link) => (
                        <Link 
                            key={link.name}
                            to={link.path}
                            className={`${isActive(link.path) ? 'text-primary font-bold' : 'text-white'} text-lg py-2 border-b border-white/5`}
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button 
                        onClick={() => { navigate('/contact'); setIsOpen(false); }}
                        className="mt-4 w-full py-4 bg-primary rounded-lg text-white font-bold text-center shadow-lg"
                    >
                        Book a Table
                    </button>
                </div>
            )}
        </header>
    );
};

export default Navbar;
