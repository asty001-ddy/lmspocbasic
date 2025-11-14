import { TrendingUp, Award, AlertCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StudentDashboardProps {
  role: string;
}

export default function StudentDashboard({ role }: StudentDashboardProps) {
  const stats = [
    { label: 'Current Grade', value: '85%', icon: TrendingUp, color: 'bg-blue-50' },
    { label: 'Assignments', value: '3 due', icon: Clock, color: 'bg-orange-50' },
    { label: 'Achievements', value: '12', icon: Award, color: 'bg-green-50' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className={`${stat.color}`}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</p>
                  </div>
                  <Icon className="w-12 h-12 text-slate-400" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Assignments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="w-12 h-12 bg-blue-200 rounded-lg flex items-center justify-center text-blue-600 font-bold">
                  {i}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">Math Assignment {i}</h4>
                  <p className="text-sm text-slate-600 mt-1">Due in {5 - i} days • 10 questions</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  Start
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {role === 'student' && (
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-amber-900">Action Required</h4>
                <p className="text-sm text-amber-800 mt-1">You have 2 overdue assignments. Please submit them soon to improve your grade.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
