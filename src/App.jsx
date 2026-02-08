import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import SimulationPage from './pages/SimulationPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <Router>
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
        <Header />
        <main className="flex-1 p-6 lg:px-12 max-w-[1600px] mx-auto w-full">
          <Routes>
            <Route path="/" element={<SimulationPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </main>

        {/* Background Ambience */}
        <div className="fixed top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <div className="fixed bottom-1/4 left-0 w-96 h-96 bg-quantum-cyan/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      </div>
    </Router>
  );
}

export default App;
