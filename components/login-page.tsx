import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface LoginPageProps {
  onLogin: (role: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState('student');

  const roles = [
    { id: 'student', label: 'Student', color: 'bg-blue-50 border-blue-200' },
    { id: 'parent', label: 'Parent', color: 'bg-purple-50 border-purple-200' },
    { id: 'teacher', label: 'Teacher', color: 'bg-green-50 border-green-200' },
    { id: 'assistant', label: 'Assistant Teacher', color: 'bg-amber-50 border-amber-200' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-slate-900">LMS Portal</CardTitle>
          <p className="text-slate-600 text-sm mt-2">Learning Management System</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">Select Your Role</label>
            <div className="grid grid-cols-2 gap-3">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`p-3 rounded-lg border-2 text-center transition-all ${
                    selectedRole === role.id
                      ? `${role.color} border-current shadow-md scale-105`
                      : `${role.color} border-current opacity-70 hover:opacity-100`
                  }`}
                >
                  <p className="font-semibold text-slate-900">{role.label}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <Button onClick={() => onLogin(selectedRole)} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold">
            Sign In
          </Button>

          <p className="text-center text-xs text-slate-500">Demo: Click Sign In to explore as any role</p>
        </CardContent>
      </Card>
    </div>
  );
}
