'use client';

import { useState } from 'react';
import { Megaphone, Calendar, User, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AnnouncementsPageProps {
  role: string;
}

export default function AnnouncementsPage({ role }: AnnouncementsPageProps) {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<number | null>(null);

  const announcements = [
    {
      id: 1,
      title: 'Holiday Break Schedule',
      author: 'Admin',
      date: 'Dec 10, 2024',
      preview: 'School will be closed from December 20th to January 5th...',
      content:
        'School will be closed from December 20th to January 5th for the holiday break. Please ensure all assignments are submitted before the break. Classes will resume on January 6th, 2025.',
    },
    {
      id: 2,
      title: 'New Science Lab Equipment',
      author: 'Dr. Williams',
      date: 'Dec 8, 2024',
      preview: 'We have received new lab equipment for the science department...',
      content: 'We are excited to announce the arrival of new lab equipment. All students will have access starting next week. Orientation sessions will be conducted during class hours.',
    },
    {
      id: 3,
      title: 'Quiz Rescheduled',
      author: 'Ms. Johnson',
      date: 'Dec 5, 2024',
      preview: 'The English Literature quiz has been rescheduled...',
      content: 'The English Literature quiz originally scheduled for December 12th has been rescheduled to December 15th. Please prepare accordingly.',
    },
  ];

  const current = announcements.find((a) => a.id === selectedAnnouncement);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Announcements</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="space-y-2">
            {announcements.map((announcement) => (
              <button
                key={announcement.id}
                onClick={() => setSelectedAnnouncement(announcement.id)}
                className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                  selectedAnnouncement === announcement.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-slate-200 hover:border-blue-400'
                }`}
              >
                <p className="font-semibold text-slate-900 text-sm">{announcement.title}</p>
                <p className="text-xs text-slate-500 mt-1">{announcement.date}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          {current ? (
            <Card>
              <CardHeader>
                <CardTitle>{current.title}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-slate-600 mt-2">
                  <div className="flex items-center gap-1">
                    <User size={16} />
                    {current.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    {current.date}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 leading-relaxed">{current.content}</p>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="pt-12 text-center">
                <Megaphone className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600">Select an announcement to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
