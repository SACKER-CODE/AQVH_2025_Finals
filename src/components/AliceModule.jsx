import React from 'react';
import { useSimulation } from '../context/SimulationContext';

const AliceModule = () => {
    const { aliceSequence } = useSimulation();

    return (
        <div className="lg:col-span-3 glass p-6 rounded-xl text-center space-y-6 border-l-4 border-l-primary relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3 opacity-30 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-primary text-4xl">wifi_tethering</span>
            </div>
            <div className="flex flex-col items-center gap-4">
                <div className="relative">
                    <div className="size-24 mx-auto bg-primary/10 rounded-full flex items-center justify-center border border-primary/30 relative z-10">
                        <span className="material-symbols-outlined text-5xl text-primary">sensors</span>
                    </div>
                    <div className="absolute inset-0 -m-3 border border-dashed border-primary/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">Alice</h3>
                    <p className="text-xs text-slate-400 font-mono">Transmitter Module</p>
                </div>

                {/* Dynamic State Preparation Visuals */}
                <div className="w-full bg-slate-900/50 p-3 rounded-lg border border-slate-800 min-h-[100px] max-h-[200px] overflow-y-auto custom-scrollbar">
                    <p className="text-[10px] text-slate-400 font-mono uppercase mb-2 text-left sticky top-0 bg-slate-900/90 z-10 py-1">State Preparation Queue</p>

                    {aliceSequence.length === 0 ? (
                        <div className="flex items-center justify-center h-20 text-slate-600 text-xs font-mono">
                            Ready to generate...
                        </div>
                    ) : (
                        <div className="grid grid-cols-4 gap-2">
                            {aliceSequence.map((item, index) => {
                                let polClass = "";
                                let title = "";

                                if (item.basis === '+') {
                                    if (item.bit === 0) { polClass = "pol-v"; title = "Vertical (0)"; }
                                    else { polClass = "pol-h"; title = "Horizontal (1)"; }
                                } else {
                                    if (item.bit === 0) { polClass = "pol-d1"; title = "Diagonal 45° (0)"; }
                                    else { polClass = "pol-d2"; title = "Anti-Diagonal 135° (1)"; }
                                }

                                return (
                                    <div key={index} className="flex flex-col items-center gap-1 animate-fadeIn">
                                        <div className="size-8 rounded bg-slate-800 flex items-center justify-center border border-primary/40 transition-colors cursor-help" title={title}>
                                            <span className={`polarization-icon ${polClass} ${item.basis === '+' ? 'text-primary' : 'text-quantum-cyan'}`}></span>
                                        </div>
                                        <span className="text-[9px] font-mono text-slate-500">{item.bit}</span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="flex justify-center gap-2">
                    <span className="px-2 py-1 bg-primary/20 rounded text-[10px] font-mono border border-primary/40 uppercase text-primary">Laser Active</span>
                    <span className="px-2 py-1 bg-slate-800 rounded text-[10px] font-mono border border-slate-700 uppercase text-slate-400">RNG Ready</span>
                </div>
            </div>
        </div>
    );
};

export default AliceModule;
