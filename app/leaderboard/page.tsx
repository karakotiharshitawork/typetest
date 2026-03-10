'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

type Timeframe = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'ALL_TIME';

const MOCK_LEADERBOARD = [
  { rank: 1, username: 'TypeMaster', wpm: 145, accuracy: 98.5, icon: '👑' },
  { rank: 2, username: 'SpeedDemon', wpm: 138, accuracy: 97.8, icon: '⚡' },
  { rank: 3, username: 'KeyboardNinja', wpm: 132, accuracy: 99.1, icon: '🥋' },
  { rank: 4, username: 'FlashFinger', wpm: 128, accuracy: 96.5, icon: '🔥' },
  { rank: 5, username: 'TypingGod', wpm: 125, accuracy: 98.2, icon: '🎯' },
  { rank: 6, username: 'QuickClicks', wpm: 122, accuracy: 97.1, icon: '⭐' },
  { rank: 7, username: 'SpeedRacer', wpm: 118, accuracy: 96.8, icon: '🏎️' },
  { rank: 8, username: 'ProTypist', wpm: 115, accuracy: 98.9, icon: '🏆' },
  { rank: 9, username: 'NextLevel', wpm: 112, accuracy: 95.5, icon: '🚀' },
  { rank: 10, username: 'TopNotch', wpm: 108, accuracy: 97.2, icon: '✨' },
];

export default function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState<Timeframe>('ALL_TIME');

  const timeframeOptions: { label: string; value: Timeframe }[] = [
    { label: 'Daily', value: 'DAILY' },
    { label: 'Weekly', value: 'WEEKLY' },
    { label: 'Monthly', value: 'MONTHLY' },
    { label: 'All Time', value: 'ALL_TIME' },
  ];

  const getMedalColor = (rank: number) => {
    if (rank === 1) return 'bg-yellow-500/20 border-yellow-500';
    if (rank === 2) return 'bg-gray-500/20 border-gray-500';
    if (rank === 3) return 'bg-orange-500/20 border-orange-500';
    return 'bg-white/50 dark:bg-slate-800/50 border-white/30 dark:border-white/10';
  };

  const getMedalEmoji = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Hero */}
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex justify-center mb-4">
            <Trophy className="text-yellow-500" size={48} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
            Global Leaderboard
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Compete with typists from around the world
          </p>
        </motion.div>

        {/* Timeframe Selector */}
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {timeframeOptions.map((option) => (
            <Button
              key={option.value}
              onClick={() => setTimeframe(option.value)}
              variant={timeframe === option.value ? 'default' : 'outline'}
              size="sm"
            >
              {option.label}
            </Button>
          ))}
        </motion.div>

        {/* Leaderboard Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp size={24} />
                Top Performers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {MOCK_LEADERBOARD.map((entry, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all hover:shadow-lg ${getMedalColor(entry.rank)}`}
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-white/30 dark:bg-slate-700/30 font-bold text-lg">
                        {getMedalEmoji(entry.rank)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{entry.icon}</span>
                          <h3 className="font-semibold text-slate-900 dark:text-white">
                            {entry.username}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <div className="font-bold text-pastel-purple-dark dark:text-pastel-purple-light">
                          {entry.wpm} WPM
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">
                          {entry.accuracy}% accuracy
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Your Rank Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-gradient-to-r from-pastel-purple-light/30 to-pastel-blue-light/30 dark:from-slate-800/50 dark:to-slate-800/50">
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-pastel-purple-dark">
                    #42
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Your Rank
                  </p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-pastel-blue-dark">
                    95
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Your WPM
                  </p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-pastel-pink-dark">
                    94.2%
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Accuracy
                  </p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-500">
                    ↑ 5
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Week Progress
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
