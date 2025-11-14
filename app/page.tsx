'use client';

import { useState } from 'react';
import LoginPage from '@/components/login-page';
import Dashboard from '@/components/dashboard';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('student');

  const handleLogin = (role: string) => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return <Dashboard role={userRole} onLogout={() => setIsLoggedIn(false)} onChangeRole={handleLogin} />;
}
