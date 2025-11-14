import { Bell, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TopBarProps {
  role: string;
  onLogout: () => void;
  onChangeRole: (role: string) => void;
}

export default function TopBar({ role, onLogout, onChangeRole }: TopBarProps) {
  const roleLabels: Record<string, string> = {
    student: 'Student',
    parent: 'Parent',
    teacher: 'Teacher',
    assistant: 'Assistant Teacher',
  };

  return (
    <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
      <h2 className="text-xl font-semibold text-slate-900">Welcome, {roleLabels[role]}</h2>
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-slate-100 rounded-lg transition">
          <Bell size={20} className="text-slate-600" />
        </button>
        <div className="flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-lg">
          <User size={18} className="text-slate-600" />
          <select
            value={role}
            onChange={(e) => onChangeRole(e.target.value)}
            className="bg-transparent text-slate-900 font-medium outline-none cursor-pointer"
          >
            <option value="student">Student</option>
            <option value="parent">Parent</option>
            <option value="teacher">Teacher</option>
            <option value="assistant">Assistant Teacher</option>
          </select>
        </div>
        <Button
          onClick={onLogout}
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <LogOut size={18} />
          Logout
        </Button>
      </div>
    </div>
  );
}
