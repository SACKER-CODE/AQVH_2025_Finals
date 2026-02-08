import React from 'react';
import { useSimulation } from '../context/SimulationContext';

const StatsPanel = () => {
    const { simulationStats, simulationStatus } = useSimulation();

    const showStats = simulationStatus === 'SIFTING' || simulationStatus === 'FINISHED';

    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-12">
            <div className="glass p-4 rounded-xl">
                <p className="text-[10px] font-mono text-slate-400 uppercase">Quantum Bit Error Rate (QBER)</p>
                <div className="flex items-baseline gap-2">
                    <p className="text-2xl font-bold text-white">{showStats ? `${simulationStats.qber.toFixed(2)}%` : '---'}</p>
                    {showStats && simulationStats.qber > 0 && <span className="text-[10px] text-quantum-red animate-pulse">EVE DETECTED?</span>}
                </div>
                <div className="w-full bg-slate-800 h-1 mt-2 rounded-full overflow-hidden">
                    <div className="bg-quantum-red h-full transition-all duration-500" style={{ width: showStats ? `${Math.min(simulationStats.qber * 2, 100)}%` : '0%' }}></div>
                </div>
            </div>
            <div className="glass p-4 rounded-xl">
                <p className="text-[10px] font-mono text-slate-400 uppercase">Sifting Efficiency</p>
                <p className="text-2xl font-bold text-white">{showStats ? `${simulationStats.efficiency.toFixed(1)}%` : '---'}</p>
                <p className="text-[10px] text-slate-500">Exp: ~50%</p>
            </div>
            <div className="glass p-4 rounded-xl border-l-4 border-l-quantum-cyan">
                <p className="text-[10px] font-mono text-slate-400 uppercase">Sifted Key Length</p>
                <p className="text-2xl font-bold text-white">{showStats ? `${simulationStats.siftedKeyLength} Bits` : '---'}</p>
                <p className="text-[10px] text-slate-500">Ready for Privacy Amp</p>
            </div>
            <div className={`glass p-4 rounded-xl border-l-4 ${!showStats ? 'border-l-slate-600' : (simulationStats.qber >= 11 ? 'border-l-quantum-red' : (simulationStats.qber > 0 ? 'border-l-yellow-500' : 'border-l-quantum-green'))}`}>
                <p className="text-[10px] font-mono text-slate-400 uppercase">Channel Security</p>
                <div className="flex items-center gap-2">
                    <p className={`text-2xl font-bold ${!showStats ? 'text-slate-500' : (simulationStats.qber >= 11 ? 'text-quantum-red' : (simulationStats.qber > 0 ? 'text-yellow-500' : 'text-quantum-green'))}`}>
                        {!showStats ? 'AWAITING COMPARE' : (simulationStats.qber >= 11 ? 'COMPROMISED' : (simulationStats.qber > 0 ? 'WARNING' : 'SECURE'))}
                    </p>
                    <span className="material-symbols-outlined text-sm opacity-50">
                        {!showStats ? 'hourglass_empty' : (simulationStats.qber >= 11 ? 'gpp_bad' : 'verified_user')}
                    </span>
                </div>
                <p className="text-[10px] text-slate-500">
                    {!showStats ? 'Sifting pending...' : (simulationStats.qber >= 11 ? 'Abort Protocol!' : (simulationStats.qber > 0 ? 'Error correction needed' : 'Perfect Secrecy'))}
                </p>
            </div>

            {/* Final Key Display */}
            <div className="glass p-6 rounded-xl col-span-1 sm:col-span-2 lg:col-span-4 border border-slate-800 bg-slate-900/40 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span className="material-symbols-outlined text-6xl text-quantum-green">vpn_key</span>
                </div>
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">key</span> Final Generated Key
                </p>

                {showStats && simulationStats.finalKeyString ? (
                    <div className="flex flex-col gap-2">
                        <div className="font-mono text-xl sm:text-3xl tracking-[0.2em] text-white break-all leading-relaxed" style={{ textShadow: '0 0 20px rgba(0, 255, 157, 0.3)' }}>
                            {simulationStats.finalKeyString}
                        </div>
                        <div className="flex items-center gap-4 mt-2">
                            <span className="text-[10px] bg-quantum-green/10 text-quantum-green px-2 py-1 rounded border border-quantum-green/20">
                                Length: {simulationStats.finalKeyLength} bits
                            </span>
                            <span className="text-[10px] text-slate-500">
                                Shared Secret Established
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-2 text-slate-600 italic">
                        <span className="w-2 h-2 rounded-full bg-slate-600 animate-pulse"></span>
                        Waiting for sifting to complete...
                    </div>
                )}
            </div>
        </section>
    );
};

export default StatsPanel;
