import React from 'react';

const QuantumEducation = () => {
    return (
        <section id="quantum-theory" className="grid grid-cols-1 md:grid-cols-2 gap-8 py-10 text-slate-300">
            {/* Quantum Key Distribution (QKD) Card */}
            <div className="glass p-8 rounded-2xl relative overflow-hidden group hover:border-quantum-cyan/30 transition-all duration-500">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 group-hover:bg-primary/10 transition-colors"></div>

                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-primary/20 rounded-lg text-primary">
                        <span className="material-symbols-outlined text-3xl">lock</span>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Quantum Key Distribution</h2>
                        <span className="text-xs font-mono text-primary uppercase tracking-widest">Secure Communication</span>
                    </div>
                </div>

                <div className="space-y-4 leading-relaxed">
                    <p>
                        <strong className="text-white">Quantum Key Distribution (QKD)</strong> is a secure communication method that implements a cryptographic protocol involving components of quantum mechanics. It enables two parties, typically referred to as <strong>Alice</strong> (sender) and <strong>Bob</strong> (receiver), to produce a shared random secret key known only to them.
                    </p>
                    <p>
                        The unique property of QKD is the ability of the two communicating users to detect the presence of any third party trying to gain knowledge of the key. This results from a fundamental aspect of quantum mechanics: the process of measuring a quantum system in general disturbs the system. A third party trying to eavesdrop on the key must in some way measure it, thus introducing detectable anomalies.
                    </p>

                    <div className="mt-6 p-4 bg-background-dark/50 rounded-xl border border-white/5">
                        <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm text-quantum-green">verified</span>
                            Key Principles
                        </h3>
                        <ul className="list-disc list-inside space-y-1 text-sm text-slate-400">
                            <li><strong className="text-slate-200">Heisenberg Uncertainty Principle:</strong> Measuring a quantum state changes it.</li>
                            <li><strong className="text-slate-200">No-Cloning Theorem:</strong> It is impossible to create an identical copy of an arbitrary unknown quantum state.</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* BB84 Protocol Card */}
            <div className="glass p-8 rounded-2xl relative overflow-hidden group hover:border-quantum-cyan/30 transition-all duration-500">
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-quantum-cyan/5 rounded-full blur-3xl -z-10 group-hover:bg-quantum-cyan/10 transition-colors"></div>

                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-quantum-cyan/20 rounded-lg text-quantum-cyan">
                        <span className="material-symbols-outlined text-3xl">hub</span>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">BB84 Protocol</h2>
                        <span className="text-xs font-mono text-quantum-cyan uppercase tracking-widest">Bennett & Brassard (1984)</span>
                    </div>
                </div>

                <div className="space-y-4 leading-relaxed">
                    <p>
                        The <strong className="text-white">BB84 Protocol</strong> was the first quantum cryptography protocol. It relies on the fact that information is encoded in non-orthogonal quantum states.
                    </p>
                    <p>
                        The protocol uses photon polarization states to transmit information.
                        Alice sends photons with polarizations chosen at random from two bases:
                    </p>

                    <div className="grid grid-cols-2 gap-4 my-4">
                        <div className="bg-background-dark/80 p-3 rounded-lg border border-slate-700 text-center">
                            <span className="text-xs font-mono text-slate-400 block mb-1">Rectilinear (+)</span>
                            <div className="flex justify-center gap-4">
                                <span className="polarization-icon pol-h text-quantum-cyan h-6 w-6" title="0° (Horizontal)"></span>
                                <span className="polarization-icon pol-v text-quantum-cyan h-6 w-6" title="90° (Vertical)"></span>
                            </div>
                        </div>
                        <div className="bg-background-dark/80 p-3 rounded-lg border border-slate-700 text-center">
                            <span className="text-xs font-mono text-slate-400 block mb-1">Diagonal (×)</span>
                            <div className="flex justify-center gap-4">
                                <span className="polarization-icon pol-d1 text-primary h-6 w-6" title="45°"></span>
                                <span className="polarization-icon pol-d2 text-primary h-6 w-6" title="135°"></span>
                            </div>
                        </div>
                    </div>

                    <p className="text-sm">
                        Bob measures the incoming photons by randomly choosing between the Rectilinear (+) and Diagonal (×) bases. After transmission, they compare their chosen bases over a public channel (this is the <strong>Sifting</strong> phase). If the bases match, they keep the bit; otherwise, they discard it.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default QuantumEducation;
