import React from 'react';
import { useSimulation } from '../context/SimulationContext';

const TransmissionLedger = () => {
    const { aliceSequence, bobSequence, simulationStatus, bitLength, isEveActive } = useSimulation();
    const [scanIndex, setScanIndex] = React.useState(-1);

    // Reset scan when new sequence generated
    React.useEffect(() => {
        if (simulationStatus === 'GENERATED' || simulationStatus === 'IDLE') {
            setScanIndex(-1);
        }
    }, [simulationStatus]);

    // Start scanning when status is SIFTING
    React.useEffect(() => {
        if (simulationStatus === 'SIFTING') {
            let current = -1;
            const interval = setInterval(() => {
                current++;
                if (current < bitLength) {
                    setScanIndex(current);
                } else {
                    setScanIndex(bitLength);
                    clearInterval(interval);
                }
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [simulationStatus, bitLength]);

    // Use REM units for alignment
    const getLeftPos = (index) => `calc(12rem + (${index} * 4rem))`;
    const getCenterPos = (index) => {
        // If index is bitLength (finished), position loosely at the end or center
        if (index >= bitLength) {
            return `calc(12rem + (${bitLength - 1} * 4rem) + 4rem)`;
        }
        return `calc(12rem + (${index} * 4rem) + 2rem)`;
    };

    // Calculate Final Key Logic
    const finalKeyBits = bobSequence.map((item, i) => {
        const aliceItem = aliceSequence[i];
        if (aliceItem && item.measuredBasis === aliceItem.basis) {
            return item.measuredBit;
        }
        return null;
    }).filter(b => b !== null);

    return (
        <section className="glass rounded-2xl overflow-hidden border border-slate-800 relative">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-background-dark/40">
                <h3 className="text-sm font-bold font-mono text-primary uppercase">Transmission Ledger (Quantum States)</h3>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                        <span className="w-2 h-2 rounded-full bg-quantum-green"></span> MATCH
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                        <span className="w-2 h-2 rounded-full bg-quantum-red"></span> ERROR
                    </div>
                </div>
            </div>
            <div className="overflow-x-auto relative min-h-[400px]"> {/* Increased height for popup space */}

                {/* FLOATING COMPARISON BUBBLE */}
                {scanIndex >= 0 && scanIndex < bitLength && (
                    <div
                        className="absolute top-10 transform -translate-x-1/2 z-50 transition-all duration-300 pointer-events-none"
                        style={{ left: getCenterPos(scanIndex) }}
                    >
                        <div className="bg-slate-900/90 backdrop-blur-md border border-primary/50 text-white p-3 rounded-xl shadow-[0_0_30px_rgba(0,242,255,0.2)] flex flex-col items-center gap-2 min-w-[120px]">
                            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">COMPARING</p>

                            <div className="flex items-center gap-4 text-2xl font-bold">
                                {/* Alice's Basis */}
                                <span className={`${aliceSequence[scanIndex].basis === '+' ? 'text-primary' : 'text-quantum-cyan'} animate-bounce`}>
                                    {aliceSequence[scanIndex].basis === '+' ? '✛' : '✕'}
                                </span>

                                {/* Operator */}
                                <span className={`text-sm font-mono ${aliceSequence[scanIndex].basis === bobSequence[scanIndex].measuredBasis ? 'text-quantum-green' : 'text-quantum-red'}`}>
                                    {aliceSequence[scanIndex].basis === bobSequence[scanIndex].measuredBasis ? '==' : '!='}
                                </span>

                                {/* Bob's Basis */}
                                <span className={`${bobSequence[scanIndex].measuredBasis === '+' ? 'text-primary' : 'text-quantum-cyan'} animate-bounce delay-100`}>
                                    {bobSequence[scanIndex].measuredBasis === '+' ? '✛' : '✕'}
                                </span>
                            </div>

                            {/* Result Badge */}
                            <div className={`text-xs font-bold px-2 py-1 rounded w-full text-center ${aliceSequence[scanIndex].basis === bobSequence[scanIndex].measuredBasis ? 'bg-quantum-green text-slate-900' : 'bg-quantum-red text-slate-900'}`}>
                                {aliceSequence[scanIndex].basis === bobSequence[scanIndex].measuredBasis ? 'MATCH! KEEP BIT' : 'DISCARD'}
                            </div>
                        </div>
                        {/* Down Arrow Connector */}
                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-primary/50 mx-auto mt-[-1px]"></div>
                    </div>
                )}

                {/* Column Highlighter */}
                {scanIndex >= 0 && scanIndex < bitLength && (
                    <div
                        className="absolute top-0 bottom-0 bg-quantum-cyan/5 border-x-2 border-quantum-cyan/30 pointer-events-none transition-all duration-300 z-0"
                        style={{
                            left: getLeftPos(scanIndex),
                            width: '4rem'
                        }}
                    ></div>
                )}

                <table className="w-full text-left font-mono text-sm border-collapse table-fixed mt-16"> {/* Margin top for popup */}
                    <thead>
                        <tr className="bg-slate-900/50">
                            <th className="p-4 border-r border-slate-800 text-slate-500 w-48">Parameter</th>
                            {aliceSequence.map((_, i) => (
                                <th key={i} className={`p-4 text-center border-r border-slate-800/30 w-16 min-w-[4rem] transition-colors duration-300 ${i === scanIndex ? 'text-quantum-cyan scale-110' : ''}`}>
                                    {String(i + 1).padStart(2, '0')}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {/* Alice's Bits */}
                        <tr>
                            <td className="p-4 border-r border-slate-800 bg-slate-900/30 font-bold text-slate-300">Alice's Bits</td>
                            {aliceSequence.map((item, i) => (
                                <td key={i} className={`p-4 text-center text-slate-300 transition-colors duration-300 animate-scale-in ${i === scanIndex ? 'text-white font-bold' : ''}`} style={{ animationDelay: `${i * 100}ms` }}>
                                    {item.bit}
                                </td>
                            ))}
                        </tr>
                        {/* Alice's Basis */}
                        <tr>
                            <td className="p-4 border-r border-slate-800 bg-slate-900/30 font-bold text-slate-300">Alice's Basis</td>
                            {aliceSequence.map((item, i) => (
                                <td key={i} className={`p-4 text-center ${item.basis === '+' ? 'text-primary' : 'text-quantum-cyan'} transition-all duration-300 animate-scale-in ${i === scanIndex ? 'scale-150 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] z-10 relative' : ''}`} style={{ animationDelay: `${i * 100}ms` }}>
                                    {item.basis === '+' ? '✛' : '✕'}
                                </td>
                            ))}
                        </tr>

                        {/* EVE'S INTERCEPTION ROWS */}
                        {isEveActive && (
                            <>
                                <tr className="bg-quantum-red/5 border-t border-quantum-red/20">
                                    <td className="p-4 border-r border-slate-800 font-bold text-quantum-red flex items-center gap-2">
                                        <span className="material-symbols-outlined text-sm">key_visualizer</span>
                                        Eve's Guess
                                    </td>
                                    {bobSequence.map((item, i) => (
                                        <td key={i} className={`p-4 text-center ${item.eveData ? (item.eveData.basis === '+' ? 'text-primary' : 'text-quantum-cyan') : 'text-slate-500'} transition-all duration-300 ${i === scanIndex ? 'scale-125' : ''}`}>
                                            {item.eveData ? (item.eveData.basis === '+' ? '✛' : '✕') : '-'}
                                        </td>
                                    ))}
                                    {bobSequence.length === 0 && aliceSequence.map((_, i) => <td key={i} className="p-4 text-center text-slate-500 opacity-20">-</td>)}
                                </tr>
                                <tr className="bg-quantum-red/5">
                                    <td className="p-4 border-r border-slate-800 font-bold text-quantum-red">Eve's State</td>
                                    {bobSequence.map((item, i) => (
                                        <td key={i} className={`p-4 text-center text-white ${i === scanIndex ? 'font-bold' : ''}`}>
                                            {item.eveData ? item.eveData.measuredBit : '-'}
                                        </td>
                                    ))}
                                    {bobSequence.length === 0 && aliceSequence.map((_, i) => <td key={i} className="p-4 text-center text-slate-500 opacity-20">-</td>)}
                                </tr>
                                <tr className="bg-quantum-red/5 border-b border-quantum-red/20">
                                    <td className="p-4 border-r border-slate-800 font-bold text-quantum-red">Sent Over</td>
                                    {bobSequence.map((item, i) => (
                                        <td key={i} className={`p-4 text-center ${item.eveData ? (item.eveData.reEmittedBasis === '+' ? 'text-primary' : 'text-quantum-cyan') : 'text-slate-500'} transition-all duration-300`}>
                                            <span className="text-[10px] mr-1 opacity-50">Resend:</span>
                                            {item.eveData ? (item.eveData.reEmittedBasis === '+' ? '✛' : '✕') : '-'}
                                        </td>
                                    ))}
                                    {bobSequence.length === 0 && aliceSequence.map((_, i) => <td key={i} className="p-4 text-center text-slate-500 opacity-20">-</td>)}
                                </tr>
                            </>
                        )}
                        {/* Bob's Basis */}
                        <tr>
                            <td className="p-4 border-r border-slate-800 bg-slate-900/30 font-bold text-slate-300">Bob's Basis</td>
                            {bobSequence.map((item, i) => (
                                <td key={i} className={`p-4 text-center ${item.measuredBasis === '+' ? 'text-primary' : (item.measuredBasis === 'x' ? 'text-quantum-cyan' : 'text-slate-500 opacity-20')} transition-all duration-300 ${i === scanIndex ? 'scale-150 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] z-10 relative' : ''}`}>
                                    {item.measuredBasis ? (item.measuredBasis === '+' ? '✛' : '✕') : '?'}
                                </td>
                            ))}
                            {bobSequence.length === 0 && aliceSequence.map((_, i) => <td key={i} className="p-4 text-center text-slate-500 opacity-20">-</td>)}
                        </tr>
                        {/* Bob's Outcome */}
                        <tr>
                            <td className="p-4 border-r border-slate-800 bg-slate-900/30 font-bold text-slate-300">Bob's Outcome</td>
                            {bobSequence.map((item, i) => (
                                <td key={i} className={`p-4 text-center text-slate-300 transition-colors duration-300 ${i === scanIndex ? 'text-white font-bold' : ''}`}>
                                    {item.measuredBit !== null ? item.measuredBit : <span className="text-slate-500 opacity-20">?</span>}
                                </td>
                            ))}
                            {bobSequence.length === 0 && aliceSequence.map((_, i) => <td key={i} className="p-4 text-center text-slate-500 opacity-20">-</td>)}
                        </tr>
                        {/* Sifted Key (Only match + basis match) */}
                        <tr className="bg-primary/10">
                            <td className="p-4 border-r border-slate-800 font-bold text-white flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm text-quantum-green">vpn_key</span>
                                Sifted Key
                            </td>
                            {bobSequence.map((item, i) => {
                                const aliceItem = aliceSequence[i];
                                const basisMatch = aliceItem && item.measuredBasis === aliceItem.basis;
                                const isRevealed = i <= scanIndex;

                                return (
                                    <td key={i} className={`p-4 text-center transition-all duration-500 relative ${isRevealed
                                        ? (basisMatch
                                            ? (aliceItem.bit === item.measuredBit ? 'font-bold text-quantum-green bg-quantum-green/10' : 'font-bold text-quantum-red bg-quantum-red/20 ring-1 ring-inset ring-quantum-red')
                                            : 'text-slate-600 opacity-30')
                                        : 'opacity-0'
                                        }`}>
                                        {isRevealed ? (
                                            basisMatch ? (
                                                aliceItem.bit === item.measuredBit ? (
                                                    item.measuredBit
                                                ) : (
                                                    <span className="flex items-center justify-center gap-1" title="Error! Bit Mismatch (Eve Detected)">
                                                        <span className="line-through opacity-50 text-[10px]">{aliceItem.bit}</span>
                                                        <span className="text-lg">{item.measuredBit}</span>
                                                        <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-quantum-red animate-ping"></span>
                                                    </span>
                                                )
                                            ) : '—'
                                        ) : ''}
                                    </td>
                                )
                            })}
                            {bobSequence.length === 0 && aliceSequence.map((_, i) => <td key={i} className="p-4 text-center text-slate-500 opacity-20">—</td>)}
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default TransmissionLedger;
