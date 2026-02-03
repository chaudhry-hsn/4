
import React from 'react';
import { ProjectProvider } from './context/ProjectContext';
import InitiationDashboard from './components/InitiationDashboard';
import GovernanceModule from './components/GovernanceModule';
import StakeholderRegistry from './components/StakeholderRegistry';

function App() {
  return (
    <ProjectProvider>
      <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <InitiationDashboard />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 sticky top-8">
              <GovernanceModule />
              
              <div className="mt-6 p-6 bg-blue-50 border border-blue-100 rounded-xl">
                <h4 className="text-blue-800 font-bold flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                  Proactive Insight
                </h4>
                <p className="text-sm text-blue-700 leading-relaxed">
                  The Project Charter (1.1) defines the authorization for the project. By identifying stakeholders (5.1) early, you mitigate risk and secure early-stage buy-in from accountable leaders.
                </p>
              </div>
            </div>
            
            <div className="lg:col-span-7">
              <StakeholderRegistry />
            </div>
          </div>
        </div>
        
        <footer className="mt-20 border-t py-8 text-center text-gray-400 text-sm">
          Project Launchpad © {new Date().getFullYear()} • Built for Modern Project Management
        </footer>
      </div>
    </ProjectProvider>
  );
}

export default App;
