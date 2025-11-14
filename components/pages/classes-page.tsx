import { BookOpen, Play, FileText, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ClassesPageProps {
  role: string;
}

export default function ClassesPage({ role }: ClassesPageProps) {
  const classes = [
    {
      name: 'Mathematics 101',
      teacher: 'Mr. Smith',
      progress: 65,
      students: 28,
    },
    {
      name: 'English Literature',
      teacher: 'Ms. Johnson',
      progress: 72,
      students: 32,
    },
    {
      name: 'Science Lab',
      teacher: 'Dr. Williams',
      progress: 58,
      students: 24,
    },
  ];

  const tabs = [
    { id: 'lessons', label: 'Lessons', icon: BookOpen },
    { id: 'resources', label: 'Resources', icon: FileText },
    { id: 'videos', label: 'Videos', icon: Play },
    { id: 'practice', label: 'Practice Sets', icon: Zap },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Classes & Subjects</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {classes.map((cls, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">{cls.name}</CardTitle>
              <p className="text-sm text-slate-600">{cls.teacher}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Progress</span>
                  <span className="font-semibold text-slate-900">{cls.progress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${cls.progress}%` }}
                  />
                </div>
              </div>
              <div className="text-sm text-slate-600">
                {cls.students} students enrolled
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex gap-2 border-b border-slate-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className="px-4 py-3 text-sm font-medium text-slate-600 border-b-2 border-transparent hover:border-blue-600 hover:text-blue-600 transition-all"
                >
                  <Icon className="inline mr-2" size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition cursor-pointer flex items-center justify-between"
              >
                <div>
                  <h4 className="font-semibold text-slate-900">Lesson {i}: Introduction to Chapter</h4>
                  <p className="text-sm text-slate-600">Updated 2 days ago</p>
                </div>
                <button className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition text-sm">
                  View
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
