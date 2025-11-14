import { TrendingUp, AlertTriangle, Users, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReportsPage() {
  const classStats = [
    { name: 'Mathematics 101', avgScore: 78, enrolled: 28, performance: 'Good' },
    { name: 'English Literature', avgScore: 82, enrolled: 32, performance: 'Excellent' },
    { name: 'Science Lab', avgScore: 68, enrolled: 24, performance: 'At Risk' },
  ];

  const atRiskStudents = [
    { name: 'Alex Johnson', subject: 'Mathematics', score: 52, status: 'Critical' },
    { name: 'Sarah Williams', subject: 'Science', score: 58, status: 'Warning' },
    { name: 'Mike Brown', subject: 'English', score: 61, status: 'Warning' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Analytics & Reports</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Students</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">84</p>
              </div>
              <Users className="w-10 h-10 text-blue-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-600 text-sm">Avg. Score</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">76%</p>
              </div>
              <TrendingUp className="w-10 h-10 text-green-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-600 text-sm">At Risk</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">12</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-red-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-600 text-sm">Classes</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">3</p>
              </div>
              <BarChart3 className="w-10 h-10 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Class Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {classStats.map((cls, i) => (
              <div key={i} className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-slate-900">{cls.name}</h4>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      cls.performance === 'Excellent'
                        ? 'bg-green-100 text-green-700'
                        : cls.performance === 'Good'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {cls.performance}
                  </span>
                </div>
                <div className="flex gap-6 text-sm">
                  <p className="text-slate-600">Avg Score: {cls.avgScore}%</p>
                  <p className="text-slate-600">Enrolled: {cls.enrolled}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-700">
            <AlertTriangle size={20} />
            At-Risk Students
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {atRiskStudents.map((student, i) => (
              <div key={i} className="p-3 bg-white rounded-lg border border-red-200 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{student.name}</p>
                  <p className="text-sm text-slate-600">{student.subject}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-red-600">{student.score}%</p>
                  <p className="text-xs text-red-600">{student.status}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
