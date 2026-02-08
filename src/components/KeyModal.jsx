import React, { useEffect, useState } from 'react';
import { useSimulation } from '../context/SimulationContext';

const KeyModal = ({ isOpen, onClose }) => {
    const { simulationStats } = useSimulation();
    const [displayedKey, setDisplayedKey] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (isOpen && simulationStats?.finalKeyString) {
            setDisplayedKey(simulationStats.finalKeyString);
        } else if (isOpen) {
            setDisplayedKey('');
        }
    }, [isOpen, simulationStats]);

    const handleCopy = () => {
        if (displayedKey) {
            navigator.clipboard.writeText(displayedKey);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-background-dark/80 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative z-10 w-full max-w-lg glass bg-slate-900/90 rounded-2xl p-8 border border-primary/30 shadow-2xl transform transition-all animate-fade-in">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                >
                    <span className="material-symbols-outlined">close</span>
                </button>

                <div className="flex flex-col items-center text-center space-y-6">
                    <div className="p-4 bg-primary/20 rounded-full">
                        <span className="material-symbols-outlined text-4xl text-primary">vp_key</span>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-white mb-2">Export Quantum Key</h2>
                        <p className="text-slate-400 text-sm">Use this secure key for cryptographic operations.</p>
                    </div>

                    {displayedKey ? (
                        <div className="w-full space-y-4">
                            <div className="bg-background-dark p-6 rounded-xl border border-slate-700 font-mono text-xl tracking-[0.2em] text-quantum-green break-all relative group">
                                {displayedKey}
                                <div className="absolute inset-0 bg-quantum-green/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                            </div>

                            <div className="flex gap-4 justify-center">
                                <button
                                    onClick={handleCopy}
                                    className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-all active:scale-95 disabled:opacity-50"
                                >
                                    <span className="material-symbols-outlined text-lg">
                                        {copied ? 'check' : 'content_copy'}
                                    </span>
                                    {copied ? 'Copied!' : 'Copy to Clipboard'}
                                </button>
                                <button
                                    onClick={() => {
                                        const blob = new Blob([displayedKey], { type: 'text/plain' });
                                        const url = URL.createObjectURL(blob);
                                        const a = document.createElement('a');
                                        a.href = url;
                                        a.download = `quantum_key_${Date.now()}.txt`;
                                        a.click();
                                        URL.revokeObjectURL(url);
                                    }}
                                    className="flex items-center gap-2 px-6 py-2.5 bg-background-dark border border-slate-600 hover:bg-slate-800 text-slate-300 rounded-lg font-medium transition-all"
                                >
                                    <span className="material-symbols-outlined text-lg">download</span>
                                    Download .txt
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 w-full">
                            <div className="flex items-center gap-3 text-yellow-500 justify-center">
                                <span className="material-symbols-outlined">warning</span>
                                <span className="font-semibold">No Key Generated Yet</span>
                            </div>
                            <p className="text-slate-400 text-sm mt-2">
                                Please run the full simulation and ensure sifting is complete before exporting.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default KeyModal;
