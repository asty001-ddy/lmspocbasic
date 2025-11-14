'use client';

import { useState } from 'react';
import { Zap, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface QuizzesPageProps {
  role: string;
}

export default function QuizzesPage({ role }: QuizzesPageProps) {
  const [selectedQuiz, setSelectedQuiz] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const quizzes = [
    { id: 1, title: 'Math Chapter 5 Quiz', class: 'Mathematics', questions: 10, score: null },
    { id: 2, title: 'English Grammar Test', class: 'English', questions: 15, score: 92 },
    { id: 3, title: 'Science Concepts', class: 'Science', questions: 20, score: 78 },
  ];

  const currentQuiz = quizzes.find((q) => q.id === selectedQuiz);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Quizzes</h1>

      {!selectedQuiz ? (
        <div className="grid gap-4">
          {quizzes.map((quiz) => (
            <Card key={quiz.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <Zap className="w-8 h-8 text-slate-400 mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">{quiz.title}</h3>
                      <p className="text-sm text-slate-600 mt-1">{quiz.class}</p>
                      <p className="text-sm text-slate-500 mt-2">{quiz.questions} questions</p>
                    </div>
                  </div>
                  {quiz.score !== null ? (
                    <div className="text-right">
                      <p className="text-3xl font-bold text-green-600">{quiz.score}%</p>
                      <p className="text-sm text-slate-600 mt-1">Completed</p>
                    </div>
                  ) : (
                    <Button
                      onClick={() => setSelectedQuiz(quiz.id)}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Start Quiz
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>{currentQuiz?.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {!showResults ? (
              <>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-lg">
                    <p className="font-semibold text-slate-900 mb-3">
                      Question {i}: {['What is 2+2?', 'Choose the correct spelling', 'What is photosynthesis?'][i - 1]}
                    </p>
                    <div className="space-y-2">
                      {['A', 'B', 'C', 'D'].map((option) => (
                        <label key={option} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="radio"
                            name={`q${i}`}
                            value={option}
                            checked={quizAnswers[i] === option}
                            onChange={(e) => setQuizAnswers({ ...quizAnswers, [i]: e.target.value })}
                            className="w-4 h-4"
                          />
                          <span className="text-slate-700">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <Button
                  onClick={() => setShowResults(true)}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  Submit Answers
                </Button>
              </>
            ) : (
              <div className="space-y-4">
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-2" />
                  <p className="text-3xl font-bold text-green-600">85%</p>
                  <p className="text-slate-600 mt-2">Great job! You answered 17 out of 20 correctly.</p>
                </div>
                <Button
                  onClick={() => setSelectedQuiz(null)}
                  variant="outline"
                  className="w-full"
                >
                  Back to Quizzes
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
