import React from 'react';
import AliceModule from '../components/AliceModule';
import QuantumChannel from '../components/QuantumChannel';
import BobModule from '../components/BobModule';
import ControlPanel from '../components/ControlPanel';
import TransmissionLedger from '../components/TransmissionLedger';

const SimulationPage = () => {
    return (
        <div className="space-y-8 animate-fade-in">
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center py-10">
                <AliceModule />
                <QuantumChannel />
                <BobModule />
            </section>

            <ControlPanel />
            <TransmissionLedger />
        </div>
    );
};

export default SimulationPage;
