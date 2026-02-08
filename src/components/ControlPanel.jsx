import React from 'react';
import { useSimulation } from '../context/SimulationContext';

const ControlPanel = () => {
    const {
        generateBits,
        sendPhotons,
        bitLength,
        setBitLength,
        isEveActive,
        setIsEveActive,
        simulationStatus,
        startComparison
    } = useSimulation();

    return (
        <section className="glass rounded-2xl p-6 shadow-2xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <button
                        onClick={generateBits}
                        className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span className="material-symbols-outlined">bolt</span>
                        Generate Bits
                    </button>
                    <button
                        onClick={sendPhotons}
                        disabled={simulationStatus !== 'GENERATED'}
                        className="bg-transparent border border-primary/40 hover:bg-primary/10 text-primary font-bold py-3 px-8 rounded-lg flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span className="material-symbols-outlined">send</span>
                        Send Photons
                    </button>
                    {simulationStatus === 'RECEIVED' && (
                        <button
                            onClick={startComparison}
                            className="bg-transparent border border-quantum-green/40 hover:bg-quantum-green/10 text-quantum-green font-bold py-3 px-8 rounded-lg flex items-center gap-2 transition-all animate-pulse"
                        >
                            <span className="material-symbols-outlined">compare_arrows</span>
                            Compare Bases
                        </button>
                    )}
                </div>
                <div className="h-12 w-px bg-slate-700 hidden md:block"></div>
                <div className="flex items-center gap-6">
                    <div className="flex flex-col">
                        <span className="text-xs font-mono text-slate-400 uppercase">Bit Length</span>
                        <select
                            value={bitLength}
                            onChange={(e) => setBitLength(Number(e.target.value.split(' ')[0]))}
                            className="bg-background-dark border-slate-700 rounded-md text-sm mt-1 focus:ring-primary text-white"
                        >
                            <option value="8">8 Bits</option>
                            <option value="16">16 Bits</option>
                            <option value="32">32 Bits</option>
                        </select>
                    </div>
                    <div className="flex items-center gap-3 bg-background-dark/50 p-3 rounded-xl border border-slate-800">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-mono text-slate-400 uppercase">Eve Interference</span>
                            <span className={`text-sm font-bold ${isEveActive ? 'text-quantum-red' : 'text-slate-500'}`}>
                                {isEveActive ? 'ACTIVE' : 'INACTIVE'}
                            </span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                className="sr-only peer"
                                type="checkbox"
                                checked={isEveActive}
                                onChange={() => setIsEveActive(!isEveActive)}
                            />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-quantum-red"></div>
                        </label>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ControlPanel;
