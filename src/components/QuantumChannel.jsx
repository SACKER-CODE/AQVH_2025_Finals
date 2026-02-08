import React from 'react';
import { useSimulation } from '../context/SimulationContext';

const QuantumChannel = () => {
    const { simulationStatus, aliceSequence, isEveActive, setIsEveActive } = useSimulation();
    const [activeAliceBasis, setActiveAliceBasis] = React.useState(null);
    const [activeBobBasis, setActiveBobBasis] = React.useState(null);

    React.useEffect(() => {
        if (simulationStatus === 'TRANSMITTING') {
            // Alice's Filter Logic: Sync with photon emission
            let currentIndex = 0;

            // Initial set
            if (aliceSequence.length > 0) setActiveAliceBasis(aliceSequence[0].basis);

            const interval = setInterval(() => {
                currentIndex++;
                if (currentIndex < aliceSequence.length) {
                    setActiveAliceBasis(aliceSequence[currentIndex].basis);
                } else {
                    setActiveAliceBasis(null);
                }
            }, 600); // 600ms matches the stagger delay in the map function

            // Bob's Filter Logic: Random shuffle
            const bobInterval = setInterval(() => {
                setActiveBobBasis(Math.random() < 0.5 ? '+' : 'x');
            }, 200); // Fast shuffle

            return () => {
                clearInterval(interval);
                clearInterval(bobInterval);
                setActiveAliceBasis(null);
                setActiveBobBasis(null);
            };
        } else {
            setActiveAliceBasis(null);
            setActiveBobBasis(null);
        }
    }, [simulationStatus, aliceSequence]);

    return (
        <div className="lg:col-span-6 relative flex flex-col items-center justify-center w-full h-full min-h-[300px] overflow-visible">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-primary via-quantum-cyan to-primary opacity-20"></div>

            {/* Main Channel Layout */}
            <div className="w-full flex items-center justify-between gap-0 relative z-10">

                {/* Alice's Filter Station (Source) */}
                <div className="flex-shrink-0 flex flex-col items-center gap-2 group">
                    <div className="w-16 h-24 glass border border-primary/30 rounded-lg flex flex-col items-center justify-evenly relative overflow-hidden transition-all duration-300 shadow-[0_0_10px_rgba(140,37,244,0.1)]">
                        <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>

                        {/* Basis (+) */}
                        <div className={`size-8 rounded border flex items-center justify-center transition-all duration-300 ${activeAliceBasis === '+' ? 'bg-primary/20 border-primary shadow-[0_0_10px_#8c25f4] scale-110' : 'border-primary/30 opacity-40'}`}>
                            <span className="material-symbols-outlined text-primary text-lg">add</span>
                        </div>

                        {/* Basis (X) */}
                        <div className={`size-8 rounded border flex items-center justify-center transition-all duration-300 ${activeAliceBasis === 'x' ? 'bg-quantum-cyan/20 border-quantum-cyan shadow-[0_0_10px_#00f2ff] scale-110' : 'border-quantum-cyan/30 opacity-40'}`}>
                            <span className="material-symbols-outlined text-quantum-cyan text-lg">close</span>
                        </div>
                    </div>
                    <span className="text-[10px] font-mono text-primary/70 uppercase">Pol. Filter</span>
                </div>

                {/* Fiber Optic Cable Segment */}
                <div className="flex-grow w-full relative">
                    <div className="w-full h-2 bg-slate-800/80 rounded-full border border-slate-700/50 shadow-inner relative overflow-hidden">
                        {/* Core glow */}
                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 bg-gradient-to-r from-primary via-white to-quantum-cyan opacity-40 blur-sm"></div>
                    </div>

                    {/* Animated Photons Container - Positioned absolutely over the cable track */}
                    <div className="absolute inset-0 pointer-events-none">
                        {simulationStatus === 'TRANSMITTING' && aliceSequence.map((item, index) => {
                            const delay = index * 0.6;
                            return (
                                <div
                                    key={index}
                                    className="absolute top-1/2 -translate-y-1/2 size-5 bg-background-dark border border-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] flex items-center justify-center z-20"
                                    style={{
                                        animation: `travelPhoton 1.5s linear forwards`,
                                        animationDelay: `${delay}s`,
                                        opacity: 0,
                                        willChange: 'left, opacity, transform'
                                    }}
                                >
                                    <span className={`polarization-icon scale-75 ${item.basis === '+' ? 'text-primary' : 'text-quantum-cyan'}`}>
                                        <span className={`block w-full h-full ${item.basis === '+'
                                            ? (item.bit === 0 ? 'pol-v' : 'pol-h')
                                            : (item.bit === 0 ? 'pol-d1' : 'pol-d2')
                                            }`}></span>
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Bob's Filter Station (Receiver) */}
                <div className="flex-shrink-0 flex flex-col items-center gap-2 group">
                    <div className="w-16 h-24 glass border border-quantum-cyan/30 rounded-lg flex flex-col items-center justify-evenly relative overflow-hidden transition-all duration-300 shadow-[0_0_10px_rgba(0,242,255,0.1)]">
                        <div className="absolute inset-0 bg-quantum-cyan/5 group-hover:bg-quantum-cyan/10 transition-colors"></div>

                        {/* Basis (+) */}
                        <div className={`size-8 rounded border flex items-center justify-center transition-all duration-100 ${activeBobBasis === '+' ? 'bg-primary/20 border-primary shadow-[0_0_10px_#8c25f4] scale-105' : 'border-primary/30 opacity-40'}`}>
                            <span className="material-symbols-outlined text-primary text-lg">add</span>
                        </div>

                        {/* Basis (X) */}
                        <div className={`size-8 rounded border flex items-center justify-center transition-all duration-100 ${activeBobBasis === 'x' ? 'bg-quantum-cyan/20 border-quantum-cyan shadow-[0_0_10px_#00f2ff] scale-105' : 'border-quantum-cyan/30 opacity-40'}`}>
                            <span className="material-symbols-outlined text-quantum-cyan text-lg">close</span>
                        </div>
                    </div>
                    <span className="text-[10px] font-mono text-quantum-cyan/70 uppercase">Analyzer</span>
                </div>

            </div>

            {/* Eve's Intercept Zone - Expanding Station */}
            <div
                className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 z-30 flex flex-col justify-center items-center transition-all duration-500`}
            >
                {/* The Floating Toggle Button (Always Visible or integrated) */}
                <div
                    className={`cursor-pointer transition-all duration-300 relative z-50 ${isEveActive ? 'translate-y-[-140%] scale-75 opacity-50 hover:opacity-100 hover:scale-90 hover:translate-y-[-130%]' : 'hover:scale-110 mb-6'}`}
                    onClick={() => setIsEveActive(!isEveActive)}
                    title={isEveActive ? "Deactivate Eavesdropper" : "Activate Eavesdropper"}
                >
                    <div className={`size-14 rounded-full border-2 border-dashed flex items-center justify-center backdrop-blur-md shadow-xl transition-all duration-500 ${isEveActive ? 'bg-quantum-red/20 border-quantum-red animate-pulse' : 'bg-background-dark/80 border-slate-600'}`}>
                        <span className={`material-symbols-outlined text-2xl ${isEveActive ? 'text-quantum-red' : 'text-slate-500'}`}>key_visualizer</span>
                    </div>
                </div>

                {/* Measurement Basis (Filter) - Visible when Eve is INACTIVE (Bob's view) */}
                {!isEveActive && (
                    <div className="glass p-3 rounded-lg border border-slate-800/80 bg-slate-900/40 backdrop-blur-sm animate-fadeIn absolute mb-80">
                        <p className="text-[10px] text-slate-400 font-mono uppercase mb-2 text-center w-full">Measurement Basis Selection</p>
                        <div className="flex justify-center gap-6 items-center px-4">
                            <div className="flex flex-col items-center gap-2 group/basis cursor-pointer">
                                <div className="relative size-12 rounded bg-slate-800 border border-primary/40 flex items-center justify-center hover:shadow-[0_0_15px_rgba(140,37,244,0.3)] transition-all">
                                    <span className="absolute inset-0 flex items-center justify-center opacity-20">
                                        <span className="w-[1px] h-full bg-primary"></span>
                                        <span className="h-[1px] w-full bg-primary absolute"></span>
                                    </span>
                                    <span className="material-symbols-outlined text-primary text-xl relative z-10">add</span>
                                </div>
                                <span className="text-[10px] font-mono text-primary uppercase">Rectilinear (+)</span>
                            </div>
                            <div className="w-px h-8 bg-slate-700"></div>
                            <div className="flex flex-col items-center gap-2 group/basis cursor-pointer">
                                <div className="relative size-12 rounded bg-slate-800 border border-quantum-cyan/40 flex items-center justify-center hover:shadow-[0_0_15px_rgba(0,242,255,0.3)] transition-all">
                                    <span className="absolute inset-0 flex items-center justify-center opacity-20 rotate-45">
                                        <span className="w-[1px] h-full bg-quantum-cyan"></span>
                                        <span className="h-[1px] w-full bg-quantum-cyan absolute"></span>
                                    </span>
                                    <span className="material-symbols-outlined text-quantum-cyan text-xl relative z-10">close</span>
                                </div>
                                <span className="text-[10px] font-mono text-quantum-cyan uppercase">Diagonal (x)</span>
                            </div>
                        </div>
                        {/* Connecting line to the hub */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-px h-6 bg-gradient-to-b from-slate-600 to-transparent"></div>
                    </div>
                )}

                {/* EVE'S ACTIVE STATION (The Analyzer & Re-emitter) */}
                {isEveActive && (
                    <div className="absolute top-1/2 -translate-y-1/2 bg-background-dark/95 backdrop-blur-xl border border-quantum-red/50 p-4 rounded-xl shadow-[0_0_50px_rgba(255,50,50,0.3)] flex flex-col items-center gap-3 animate-spawn-in min-w-[200px]">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="w-2 h-2 rounded-full bg-quantum-red animate-ping" />
                            <h3 className="text-xs font-bold font-mono text-quantum-red tracking-widest uppercase">Eavesdropper Active</h3>
                        </div>

                        <div className="flex items-center gap-4">
                            {/* Eve's Receiver (Analyzer) */}
                            <div className="flex flex-col items-center gap-1">
                                <div className="size-10 rounded border border-quantum-red/30 bg-quantum-red/10 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-quantum-red text-lg">filter_center_focus</span>
                                </div>
                                <span className="text-[9px] font-mono text-quantum-red/70 uppercase">Intercept</span>
                            </div>

                            {/* Flow Arrow */}
                            <span className="material-symbols-outlined text-slate-500 animate-pulse">arrow_right_alt</span>

                            {/* Eve's Sender (Re-emitter) */}
                            <div className="flex flex-col items-center gap-1">
                                <div className="size-10 rounded border border-quantum-red/30 bg-quantum-red/10 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-quantum-red text-lg">send</span>
                                </div>
                                <span className="text-[9px] font-mono text-quantum-red/70 uppercase">Re-send</span>
                            </div>
                        </div>

                        {/* Connection visual lines to cable */}
                        <div className="absolute top-1/2 -left-12 w-12 h-0.5 border-t-2 border-dashed border-quantum-red/50"></div>
                        <div className="absolute top-1/2 -right-12 w-12 h-0.5 border-t-2 border-dashed border-quantum-red/50"></div>
                    </div>
                )}
            </div>

            <div className="absolute bottom-4 text-center">
                <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">Quantum Channel</p>
            </div>

            <style jsx>{`
        @keyframes travelPhoton {
            0% { left: 10%; opacity: 0; transform: translateY(-50%) scale(0.5); }
            10% { opacity: 1; transform: translateY(-50%) scale(1); }
            90% { opacity: 1; transform: translateY(-50%) scale(1); }
            100% { left: 90%; opacity: 0; transform: translateY(-50%) scale(0.5); }
        }
      `}</style>
        </div>
    );
};

export default QuantumChannel;
