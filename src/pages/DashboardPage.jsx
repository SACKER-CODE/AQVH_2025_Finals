import React from 'react';
import StatsPanel from '../components/StatsPanel';
import QuantumEducation from '../components/QuantumEducation';

const DashboardPage = () => {
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="py-6">
                <h2 className="text-3xl font-bold text-white mb-2">Security Dashboard</h2>
                <p className="text-slate-400">Real-time analysis of quantum key distribution statistics and security metrics.</p>
            </div>

            <StatsPanel />
            <QuantumEducation />
        </div>
    );
};

export default DashboardPage;
