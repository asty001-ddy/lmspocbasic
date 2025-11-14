'use client';

import { useState } from 'react';
import { FileText, Upload, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface AssignmentsPageProps {
  role: string;
}

export default function AssignmentsPage({ role }: AssignmentsPageProps) {
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const assignments = [
    { id: 1, title: 'Chapter 5 Review', class: 'Mathematics', dueDate: 'Dec 15', status: 'pending' },
    { id: 2, title: 'Essay: Climate Change', class: 'English', dueDate: 'Dec 18', status: 'submitted' },
    { id: 3, title: 'Lab Report', class: 'Science', dueDate: 'Dec 20', status: 'pending' },
    { id: 4, title: 'Case Study Analysis', class: 'History', dueDate: 'Dec 12', status: 'overdue' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Assignments</h1>

      <div className="grid gap-4">
        {assignments.map((assignment) => (
          <Card key={assignment.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <FileText className="w-8 h-8 text-slate-400 mt-1" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{assignment.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">{assignment.class}</p>
                    <p className="text-sm text-slate-500 mt-2">Due: {assignment.dueDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      assignment.status === 'submitted'
                        ? 'bg-green-100 text-green-700'
                        : assignment.status === 'overdue'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {assignment.status === 'submitted' ? 'Submitted' : assignment.status === 'overdue' ? 'Overdue' : 'Pending'}
                  </div>
                  {assignment.status === 'pending' && (
                    <Button
                      size="sm"
                      onClick={() => setShowSubmitModal(true)}
                      className="gap-2 bg-blue-600 hover:bg-blue-700"
                    >
                      <Upload size={16} />
                      Submit
                    </Button>
                  )}
                  {assignment.status === 'submitted' && <CheckCircle size={20} className="text-green-600" />}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Submit Assignment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-slate-600">Drag and drop your file here</p>
                <p className="text-xs text-slate-500 mt-1">or click to browse</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowSubmitModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => setShowSubmitModal(false)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  Submit
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
