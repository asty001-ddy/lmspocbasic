'use client';

import { useState } from 'react';
import Sidebar from '@/components/sidebar';
import TopBar from '@/components/top-bar';
import StudentDashboard from '@/components/pages/student-dashboard';
import ClassesPage from '@/components/pages/classes-page';
import AssignmentsPage from '@/components/pages/assignments-page';
import QuizzesPage from '@/components/pages/quizzes-page';
import MessagesPage from '@/components/pages/messages-page';
import AnnouncementsPage from '@/components/pages/announcements-page';
import ReportsPage from '@/components/pages/reports-page';
import SettingsPage from '@/components/pages/settings-page';

interface DashboardProps {
  role: string;
  onLogout: () => void;
  onChangeRole: (role: string) => void;
}

export default function Dashboard({ role, onLogout, onChangeRole }: DashboardProps) {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <StudentDashboard role={role} />;
      case 'classes':
        return <ClassesPage role={role} />;
      case 'assignments':
        return <AssignmentsPage role={role} />;
      case 'quizzes':
        return <QuizzesPage role={role} />;
      case 'messages':
        return <MessagesPage role={role} />;
      case 'announcements':
        return <AnnouncementsPage role={role} />;
      case 'reports':
        return role === 'teacher' || role === 'assistant' ? <ReportsPage /> : <StudentDashboard role={role} />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <StudentDashboard role={role} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} role={role} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar role={role} onLogout={onLogout} onChangeRole={onChangeRole} />
        <main className="flex-1 overflow-y-auto p-6">{renderPage()}</main>
      </div>
    </div>
  );
}
