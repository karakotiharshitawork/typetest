'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

const LESSONS = [
  {
    id: 1,
    title: 'Home Row Keys',
    difficulty: 'EASY',
    description: 'Master the home row keys: A, S, D, F, J, K, L, ;',
    content: 'asdfasdf jkl; jkl; asdfasdf jkl; asdfasdf jkl; asdfasdfasdf jkl;jkl;',
  },
  {
    id: 2,
    title: 'Top Row Keys',
    difficulty: 'EASY',
    description: 'Learn the top row: Q, W, E, R, T, Y, U, I, O, P',
    content: 'qwerty qwerty qwerty qwerty qwerty typewriter typewriter type type type',
  },
  {
    id: 3,
    title: 'Bottom Row Keys',
    difficulty: 'EASY',
    description: 'Practice the bottom row: Z, X, C, V, B, N, M',
    content: 'zxcvbnm zxcvbnm buzz buzz pizza pizza amazing amazing amazing',
  },
  {
    id: 4,
    title: 'Common Words',
    difficulty: 'MEDIUM',
    description: 'Type common English words and improve your speed',
    content: 'the quick brown fox jumps over the lazy dog with remarkable speed and precision',
  },
  {
    id: 5,
    title: 'Sentences',
    difficulty: 'MEDIUM',
    description: 'Practice typing full sentences',
    content: 'The quick brown fox jumps over the lazy dog. TypenTest helps you improve your skills. Consistency is key to better typing.',
  },
  {
    id: 6,
    title: 'Paragraphs',
    difficulty: 'HARD',
    description: 'Type longer paragraphs and improve your endurance',
    content: 'Typing is a valuable skill in our digital world. The ability to type quickly and accurately can increase productivity and reduce fatigue. Regular practice with TypenTest will help you achieve better results.',
  },
];

export default function PracticePage() {
  const [selected, setSelected] = useState<typeof LESSONS[0] | null>(null);
  const [userInput, setUserInput] = useState('');
  const [stats, setStats] = useState({
    wpm: 0,
    accuracy: 0,
    errors: 0,
  });

  const handleStartPractice = (lesson: typeof LESSONS[0]) => {
    setSelected(lesson);
    setUserInput('');
    setStats({ wpm: 0, accuracy: 0, errors: 0 });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newInput = e.target.value;
    setUserInput(newInput);

    if (selected && newInput.length > 0) {
      let correct = 0;
      let errors = 0;
      const minLength = Math.min(newInput.length, selected.content.length);

      for (let i = 0; i < minLength; i++) {
        if (newInput[i] === selected.content[i]) {
          correct++;
        } else {
          errors++;
        }
      }

      const accuracy = (correct / selected.content.length) * 100;
      setStats({
        wpm: Math.round((newInput.length / 5) / (0.016667)),
        accuracy: Math.min(100, accuracy),
        errors,
      });
    }
  };

  const handleReset = () => {
    setUserInput('');
    setStats({ wpm: 0, accuracy: 0, errors: 0 });
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
            Practice Lessons
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Build your typing skills with structured lessons
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            className="lg:col-span-1 space-y-3 max-h-96 overflow-y-auto"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {LESSONS.map((lesson) => (
              <button
                key={lesson.id}
                onClick={() => handleStartPractice(lesson)}
                className={`w-full p-4 rounded-xl text-left transition-all ${selected?.id === lesson.id
                    ? 'bg-gradient-to-r from-pastel-purple-dark to-pastel-blue-dark text-white shadow-lg'
                    : 'bg-white/50 dark:bg-slate-800/50 text-slate-900 dark:text-white hover:bg-white/70'
                  }`}
              >
                <div className="font-semibold">{lesson.title}</div>
                <div className="text-xs opacity-75 mt-1">{lesson.description}</div>
                <div className="text-xs opacity-60 mt-2">{lesson.difficulty}</div>
              </button>
            ))}
          </motion.div>

          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {selected ? (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>{selected.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {selected.description}
                    </p>
                    <div className="p-4 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-sm break-words">
                      {selected.content}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Your Input</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <textarea
                      value={userInput}
                      onChange={handleInputChange}
                      placeholder="Start typing here..."
                      className="w-full p-4 rounded-lg border border-white/30 dark:border-white/10 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pastel-purple-dark min-h-40 font-mono text-sm"
                    />
                  </CardContent>
                </Card>

                <div className="grid grid-cols-3 gap-3">
                  <Card className="text-center">
                    <CardContent className="pt-4 pb-4">
                      <div className="text-3xl font-bold text-pastel-purple-dark">
                        {Math.round(stats.wpm)}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        WPM
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="text-center">
                    <CardContent className="pt-4 pb-4">
                      <div className="text-3xl font-bold text-pastel-blue-dark">
                        {Math.round(stats.accuracy * 10) / 10}%
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Accuracy
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="text-center">
                    <CardContent className="pt-4 pb-4">
                      <div className="text-3xl font-bold text-red-500">
                        {stats.errors}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Errors
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex gap-3">
                  <Button onClick={handleReset} variant="outline">
                    Reset Practice
                  </Button>
                </div>
              </>
            ) : (
              <Card>
                <CardContent className="pt-12 pb-12 text-center">
                  <BookOpen size={48} className="mx-auto mb-4 text-slate-400" />
                  <p className="text-slate-600 dark:text-slate-400">
                    Select a lesson to start practicing
                  </p>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
