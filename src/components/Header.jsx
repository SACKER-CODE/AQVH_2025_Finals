import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import KeyModal from './KeyModal';

const Header = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const navLinkClass = ({ isActive }) =>
        `text-sm font-medium transition-colors ${isActive ? 'text-primary' : 'text-slate-300 hover:text-primary'}`;

    return (
        <header className="flex items-center justify-between border-b border-primary/20 bg-background-dark/80 px-8 py-4 sticky top-0 z-50 backdrop-blur-md">
            <Link to="/" className="flex items-center gap-4 group">
                <div className="p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                    <span className="material-symbols-outlined text-primary text-3xl">settings_input_component</span>
                </div>
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-3">
                        QuantumSecure
                        <span className="flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-quantum-cyan opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-quantum-cyan"></span>
                        </span>
                    </h1>
                    <p className="text-xs text-slate-400 font-mono uppercase tracking-widest">BB84 Simulator</p>
                </div>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
                <NavLink to="/" className={navLinkClass} end>
                    Simulation
                </NavLink>
                <NavLink to="/dashboard" className={navLinkClass}>
                    Dashboard
                </NavLink>
                <a className="text-sm font-medium hover:text-primary transition-colors text-slate-300 cursor-not-allowed opacity-50" href="#">
                    Security Logs
                </a>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all quantum-glow"
                >
                    Export Key
                </button>
                <button className="text-slate-400 hover:text-white">
                    <span className="material-symbols-outlined">settings</span>
                </button>
            </nav>

            <KeyModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </header>
    );
};

export default Header;
