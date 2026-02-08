import React, { createContext, useContext, useState, useCallback } from 'react';

const SimulationContext = createContext();

export const SimulationProvider = ({ children }) => {
    const [aliceSequence, setAliceSequence] = useState([]);
    const [bobSequence, setBobSequence] = useState([]);
    const [simulationStatus, setSimulationStatus] = useState('IDLE'); // IDLE, GENERATED, TRANSMITTING, RECEIVED, FINISHED
    const [bitLength, setBitLength] = useState(16);
    const [isEveActive, setIsEveActive] = useState(false);

    // Generate Alice's Sequence
    const generateBits = useCallback(() => {
        const newSequence = Array.from({ length: bitLength }, () => {
            const bit = Math.random() < 0.5 ? 0 : 1;
            const basis = Math.random() < 0.5 ? '+' : 'x';
            return { bit, basis };
        });
        setAliceSequence(newSequence);
        setBobSequence([]); // Reset Bob's sequence
        setSimulationStatus('GENERATED');
    }, [bitLength]);

    // Send Photons (Copy to Bob)
    const sendPhotons = useCallback(() => {
        if (simulationStatus !== 'GENERATED') return;

        setSimulationStatus('TRANSMITTING');

        // Schedule sequential arrival
        aliceSequence.forEach((bit, index) => {
            // Travel time (1500ms) + Stagger (600ms * index)
            const arrivalTime = 1500 + (index * 600);

            setTimeout(() => {
                // BB84 Measurement Logic
                let photonState = { ...bit };
                let eveData = null;

                // --- EVE'S INTERFERENCE ---
                if (isEveActive) {
                    // Eve intercepts the photon
                    const eveBasis = Math.random() < 0.5 ? '+' : 'x';
                    let eveMeasuredBit = photonState.bit; // Default if match

                    // If Eve guesses wrong basis, she collapses the state to her basis
                    if (eveBasis !== photonState.basis) {
                        // Current state is destroyed, replaced by Eve's measurement
                        // 50% chance to be 0 or 1 in Eve's basis
                        eveMeasuredBit = Math.random() < 0.5 ? 0 : 1;

                        // CRITICAL: The photon sent to Bob is now defined by EVE'S basis and measurement
                        photonState = {
                            bit: eveMeasuredBit,
                            basis: eveBasis
                        };
                    }

                    // Store Eve's info
                    eveData = {
                        basis: eveBasis,             // Eve's Guess Basis
                        measuredBit: eveMeasuredBit, // Eve's Measured State
                        reEmittedBasis: eveBasis     // Eve's State Sent Over (same as basis for BB84 intercept-resend)
                    };
                }

                // --- BOB'S MEASUREMENT ---
                // 1. Bob randomly chooses a basis
                const bobBasis = Math.random() < 0.5 ? '+' : 'x';

                let measuredBit;

                // 2. Measure the photon
                // Bob measures the photon state (which might be Alice's original or Eve's altered one)
                if (photonState.basis === bobBasis) {
                    // Bases Match: Deterministic result
                    measuredBit = photonState.bit;
                } else {
                    // Bases Mismatch: Probabilistic result (50% chance of 0 or 1)
                    measuredBit = Math.random() < 0.5 ? 0 : 1;
                }

                const receivedBit = {
                    ...bit, // Keep Alice's ORIGINAL data for reference/stats
                    measuredBasis: bobBasis,
                    measuredBit: measuredBit,
                    eveData: eveData // Attach Eve's data if present
                };

                setBobSequence(prev => {
                    // Avoid duplicates if weird re-renders happen, though clean setup shouldn't
                    if (prev.length > index) return prev;
                    return [...prev, receivedBit];
                });

                // If it's the last one, mark simulation as RECEIVED
                if (index === aliceSequence.length - 1) {
                    setSimulationStatus('RECEIVED');
                }
            }, arrivalTime);
        });
    }, [simulationStatus, aliceSequence, isEveActive]);

    const [simulationStats, setSimulationStats] = useState({
        siftedKeyLength: 0,
        qber: 0,
        efficiency: 0
    });

    // Calculate Stats (Sifting & Error Check)
    const calculateStats = useCallback(() => {
        if (aliceSequence.length === 0 || bobSequence.length === 0) return;

        let totalBits = aliceSequence.length;
        let matchingBases = 0;
        let errors = 0;
        let siftedKey = '';

        bobSequence.forEach((bobItem, index) => {
            const aliceItem = aliceSequence[index];
            if (!aliceItem) return;

            // Sifting: Only look at bits where bases match
            if (bobItem.measuredBasis === aliceItem.basis) {
                matchingBases++;

                // Error Check: Did the bit flip? (Only relevant if bases matched)
                if (bobItem.measuredBit !== aliceItem.bit) {
                    errors++;
                } else {
                    siftedKey += bobItem.measuredBit;
                }
            }
        });

        setSimulationStats({
            siftedKeyLength: matchingBases,
            finalKeyLength: matchingBases, // Assuming no privacy amplification yet
            qber: matchingBases > 0 ? (errors / matchingBases) * 100 : 0,
            efficiency: (matchingBases / totalBits) * 100,
            finalKeyString: siftedKey
        });

    }, [aliceSequence, bobSequence]);

    // Start Basis Comparison (Manual Trigger)
    const startComparison = useCallback(() => {
        if (simulationStatus !== 'RECEIVED') return;
        setSimulationStatus('SIFTING');
        // Stats are calculated "live" or at end of sifting, but we can compute them now for the state
        calculateStats();
    }, [simulationStatus, calculateStats]);

    // Removed auto-trigger on 'RECEIVED' to allow manual start
    // Trigger stats calculation when SIFTING starts
    React.useEffect(() => {
        if (simulationStatus === 'SIFTING') {
            calculateStats();
        }
    }, [simulationStatus, calculateStats]);

    return (
        <SimulationContext.Provider
            value={{
                aliceSequence,
                bobSequence,
                simulationStatus,
                bitLength,
                setBitLength,
                isEveActive,
                setIsEveActive,
                generateBits,
                sendPhotons,
                startComparison,
                simulationStats
            }}
        >
            {children}
        </SimulationContext.Provider>
    );
};

export const useSimulation = () => useContext(SimulationContext);
