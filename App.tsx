import React, { useState, useMemo } from 'react';
import { Sidebar, View } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { LeaveManagement } from './components/LeaveManagement';
import { GrievanceManagement } from './components/GrievanceManagement';
import { UserManagement } from './components/UserManagement';
import { InOutManagement } from './components/InOutManagement';
import { FeeManagement } from './components/FeeManagement';
import { Login } from './components/Login';
import { useHostelData } from './hooks/useHostelData';
import { User, UserRole } from './types';
import { DevTeamLogo } from './components/icons/DevTeamLogo';
import { ReportGeneration } from './components/ReportGeneration';
import { AlertManagement } from './components/AlertManagement';

const VIEW_TITLES: Record<View, string> = {
  dashboard: 'Dashboard',
  leave: 'Leave Management',
  grievances: 'Grievance Portal',
  users: 'User Administration',
  'in-out': 'In/Out History',
  fees: 'Fee Management System',
  reports: 'Report Generation',
  alerts: 'Alert Management',
};

const Footer: React.FC = () => (
    <footer className="text-center py-4 px-8 text-xs text-slate-500 border-t border-slate-200 bg-white">
        <div className="flex justify-center items-center gap-2 mb-2">
            <DevTeamLogo className="w-4 h-4 text-slate-400" />
            <p>Developed by Durjyo</p>
        </div>
        <p className="font-semibold text-slate-600">Regd by AICTE, affiliated to SBTET AP.</p>
        <p className="mt-1">© {new Date().getFullYear()} Srinivasa Polytechnic College. All rights reserved.</p>
    </footer>
);


const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const data = useHostelData();
  const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const defaultViewForRole = useMemo<View>(() => {
    if (!currentUser) return 'dashboard';
    return 'dashboard';
  }, [currentUser]);

  const [currentView, setCurrentView] = useState<View>(defaultViewForRole);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    const defaultView = 'dashboard';
    setCurrentView(defaultView);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const renderView = () => {
    if (!currentUser) return null;

    switch (currentView) {
      case 'dashboard':
        return <Dashboard user={currentUser} data={data} />;
      case 'in-out':
        return <InOutManagement user={currentUser} data={data} />;
      case 'leave':
        return <LeaveManagement user={currentUser} data={data} />;
      case 'fees':
        return <FeeManagement user={currentUser} data={data} />;
      case 'grievances':
        return <GrievanceManagement user={currentUser} data={data} />;
      case 'users':
        return currentUser.role === UserRole.Admin ? <UserManagement data={data} /> : <div>Access Denied</div>;
      case 'reports':
        return [UserRole.Admin, UserRole.Warden, UserRole.Chairman].includes(currentUser.role) ? <ReportGeneration data={data} /> : <div>Access Denied</div>;
      case 'alerts':
        return currentUser.role === UserRole.Admin ? <AlertManagement data={data} /> : <div>Access Denied</div>;
      default:
        return <Dashboard user={currentUser} data={data} />;
    }
  };

  if (!currentUser) {
    return <Login users={data.users} onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen md:flex md:items-center md:justify-center p-0 md:p-4">
        <div className="w-full min-h-screen md:min-h-0 md:h-[95vh] md:max-w-7xl flex md:rounded-2xl md:shadow-2xl overflow-hidden bg-slate-50 relative">
            <Sidebar
                user={currentUser}
                currentView={currentView}
                setCurrentView={setCurrentView}
                isOpen={isMobileSidebarOpen}
                onClose={() => setMobileSidebarOpen(false)}
            />
            <div className="flex-1 flex flex-col w-full overflow-x-hidden">
                <Header 
                    user={currentUser} 
                    onLogout={handleLogout} 
                    title={VIEW_TITLES[currentView]}
                    onMenuButtonClick={() => setMobileSidebarOpen(true)}
                />
                <main className="flex-1 bg-slate-100 overflow-y-auto">
                    <div className="fade-in">
                        {renderView()}
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    </div>
  );
};

export default App;