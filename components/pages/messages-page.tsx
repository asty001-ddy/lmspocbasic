import { MessageCircle, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface MessagesPageProps {
  role: string;
}

export default function MessagesPage({ role }: MessagesPageProps) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Messages</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[600px]">
        <div className="md:col-span-1">
          <Card className="h-full">
            <CardHeader className="border-b border-slate-200">
              <CardTitle>Conversations</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {['Mr. Smith', 'Ms. Johnson', 'Dr. Williams', 'John Doe'].map((name, i) => (
                  <button
                    key={i}
                    className="w-full p-4 text-left hover:bg-slate-50 transition text-slate-700 hover:text-slate-900 border-l-4 border-transparent hover:border-blue-600"
                  >
                    <p className="font-medium">{name}</p>
                    <p className="text-sm text-slate-500 mt-1 truncate">Last message here...</p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card className="h-full flex flex-col">
            <CardHeader className="border-b border-slate-200">
              <CardTitle>Mr. Smith</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {[
                { author: 'Mr. Smith', text: 'Hi! How can I help you today?', time: '10:30 AM' },
                { author: 'You', text: 'Hi Mr. Smith, I have a question about the assignment.', time: '10:31 AM' },
                { author: 'Mr. Smith', text: 'Sure, feel free to ask!', time: '10:32 AM' },
              ].map((msg, i) => (
                <div key={i} className={`flex ${msg.author === 'You' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.author === 'You'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-900'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.author === 'You' ? 'text-blue-100' : 'text-slate-500'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
            <div className="border-t border-slate-200 p-4 flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                <Send size={20} />
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
