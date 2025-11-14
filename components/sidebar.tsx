import { BookOpen, FileText, MessageSquare, BarChart3, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  role: string;
}

export default function Sidebar({ currentPage, onPageChange, role }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BookOpen },
    { id: 'classes', label: 'Classes', icon: BookOpen },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'quizzes', label: 'Quizzes', icon: FileText },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'announcements', label: 'Announcements', icon: MessageSquare },
    ...(role === 'teacher' || role === 'assistant' ? [{ id: 'reports', label: 'Analytics', icon: BarChart3 }] : []),
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900">LMS</h1>
      </div>
      <nav className="flex-1 overflow-y-auto px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-3 border-t border-slate-200">
        <Button variant="outline" className="w-full justify-start gap-2">
          <LogOut size={20} />
          Logout
        </Button>
      </div>
    </div>
  );
}
