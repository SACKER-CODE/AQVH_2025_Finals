import React from 'react';
import { useSimulation } from '../context/SimulationContext';

const BobModule = () => {
    const { bobSequence, simulationStatus } = useSimulation();

    return (
        <div className="lg:col-span-3 glass p-6 rounded-xl text-center space-y-6 border-r-4 border-r-quantum-cyan relative overflow-hidden group">
            <div className="absolute top-0 left-0 p-3 opacity-30 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-quantum-cyan text-4xl">filter_center_focus</span>
            </div>
            <div className="flex flex-col items-center gap-4">
                <div className="relative">
                    <div className="size-24 mx-auto bg-quantum-cyan/10 rounded-full flex items-center justify-center border border-quantum-cyan/30 relative z-10 overflow-hidden">
                        <span className="material-symbols-outlined text-5xl text-quantum-cyan relative z-10">grid_view</span>
                        <div className={`absolute inset-0 bg-black opacity-10 ${simulationStatus === 'TRANSMITTING' ? 'animate-pulse' : ''}`}></div>
                    </div>
                    <div className="absolute inset-0 -m-3 border-t-2 border-quantum-cyan/50 rounded-full animate-[spin_3s_linear_infinite]"></div>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">Bob</h3>
                    <p className="text-xs text-slate-400 font-mono">Receiver Module</p>
                </div>

                {/* Received Photons Visuals - Moved to Bottom (Result) */}

                {/* Received Photons Visuals - Moved to Bottom (Result) */}
                <div className="w-full bg-slate-900/50 p-3 rounded-lg border border-slate-800 min-h-[100px] max-h-[200px] overflow-y-auto custom-scrollbar">
                    <p className="text-[10px] text-slate-400 font-mono uppercase mb-2 text-left sticky top-0 bg-slate-900/90 z-10 py-1">Received Photons</p>

                    {bobSequence.length === 0 ? (
                        <div className="flex items-center justify-center h-20 text-slate-600 text-xs font-mono">
                            {simulationStatus === 'TRANSMITTING' ? 'Receiving...' : 'Waiting for transmission...'}
                        </div>
                    ) : (
                        <div className="grid grid-cols-4 gap-2">
                            {bobSequence.map((item, index) => {
                                let polClass = "";
                                let title = "";

                                // Visualizing Bob's Measurement
                                // We use measuredBasis and measuredBit if available
                                const basis = item.measuredBasis || item.basis; // Fallback only if needed
                                const bit = item.measuredBit !== null && item.measuredBit !== undefined ? item.measuredBit : item.bit;

                                if (basis === '+') {
                                    if (bit === 0) { polClass = "pol-v"; title = `Vertical (0) - Measured in +`; }
                                    else { polClass = "pol-h"; title = `Horizontal (1) - Measured in +`; }
                                } else {
                                    if (bit === 0) { polClass = "pol-d1"; title = `Diagonal 45° (0) - Measured in X`; }
                                    else { polClass = "pol-d2"; title = `Anti-Diagonal 135° (1) - Measured in X`; }
                                }

                                return (
                                    <div key={index} className="flex flex-col items-center gap-1 animate-fadeIn">
                                        <div className="size-8 rounded bg-slate-800 flex items-center justify-center border border-quantum-cyan/40 transition-colors cursor-help" title={title}>
                                            <span className={`polarization-icon ${polClass} ${basis === '+' ? 'text-primary' : 'text-quantum-cyan'}`}></span>
                                        </div>
                                        <span className="text-[9px] font-mono text-slate-500">?</span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
                <div className="flex justify-center gap-2">
                    <span className="px-2 py-1 bg-quantum-cyan/20 rounded text-[10px] font-mono border border-quantum-cyan/40 uppercase text-quantum-cyan">APD Ready</span>
                    <span className="px-2 py-1 bg-slate-800 rounded text-[10px] font-mono border border-slate-700 uppercase text-slate-400">Sync Locked</span>
                </div>
            </div>
        </div>
    );
};

export default BobModule;
