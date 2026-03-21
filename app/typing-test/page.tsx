'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Play, Square } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { TypingEngine } from '@/lib/typing-engine';

const SAMPLE_TEXT = "The quick brown fox jumps over the lazy dog. typeNtest helps you improve your typing speed and accuracy with real-time analytics and personalized practice routines. You can track your progress, compete on global leaderboards, and master keyboard shortcuts to boost your productivity.";

const TIMER_OPTIONS = [15, 30, 60, 120];

export default function TypingTestPage() {
    const [testText, setTestText] = useState(SAMPLE_TEXT);
    const [userInput, setUserInput] = useState('');
    const [isActive, setIsActive] = useState(false);
    const [timeLeft, setTimeLeft] = useState(60);
    const [selectedTime, setSelectedTime] = useState(60);
    const [testComplete, setTestComplete] = useState(false);
    const [stats, setStats] = useState({
        wpm: 0,
        accuracy: 0,
        errors: 0,
        rawWpm: 0,
    });

    const inputRef = useRef<HTMLInputElement>(null);
    const engineRef = useRef<TypingEngine | null>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Initialize typing engine
    useEffect(() => {
        engineRef.current = new TypingEngine(testText);
    }, [testText]);

    // Timer logic
    useEffect(() => {
        if (!isActive || timeLeft <= 0) {
            if (timerRef.current) clearInterval(timerRef.current);
            return;
        }

        timerRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    setIsActive(false);
                    setTestComplete(true);
                    calculateFinalStats();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isActive, timeLeft]);

    const startTest = () => {
        setIsActive(true);
        setTestComplete(false);
        setTestText('');
        setTimeLeft(selectedTime);
        setUserInput('');
        setStats({ wpm: 0, accuracy: 0, errors: 0, rawWpm: 0 });

        if (engineRef.current) {
            engineRef.current.reset();
            engineRef.current.start();
        }

        inputRef.current?.focus();
    };

    const resetTest = () => {
        setIsActive(false);
        setTestComplete(false);
        setUserInput('');
        setTimeLeft(selectedTime);
        setStats({ wpm: 0, accuracy: 0, errors: 0, rawWpm: 0 });

        if (engineRef.current) {
            engineRef.current.reset();
        }

        if (timerRef.current) clearInterval(timerRef.current);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newInput = e.target.value;
        setUserInput(newInput);

        if (engineRef.current && isActive) {
            engineRef.current.recordInput(newInput);

            // Update real-time stats
            const elapsed = selectedTime - timeLeft + (selectedTime - timeLeft === 0 ? 1 : 0);
            if (elapsed > 0) {
                const newStats = {
                    wpm: engineRef.current.calculateWPM(),
                    accuracy: engineRef.current.calculateAccuracy(),
                    errors: engineRef.current.countErrors(),
                    rawWpm: engineRef.current.calculateRawWPM(),
                };
                setStats(newStats);
            }
        }
    };

    const calculateFinalStats = () => {
        if (engineRef.current) {
            setStats({
                wpm: engineRef.current.calculateWPM(),
                accuracy: engineRef.current.calculateAccuracy(),
                errors: engineRef.current.countErrors(),
                rawWpm: engineRef.current.calculateRawWPM(),
            });
        }
    };

    const renderTestText = () => {
        return testText.split('').map((char, i) => {
            let colorClass = 'text-slate-600 dark:text-slate-400';

            if (i < userInput.length) {
                if (userInput[i] === char) {
                    colorClass = 'text-green-500 bg-green-500/10';
                } else {
                    colorClass = 'text-red-500 bg-red-500/10';
                }
            }

            return (
                <span
                    key={i}
                    className={`relative transition-colors ${colorClass} ${i === userInput.length && isActive ? 'bg-pastel-blue-light/30 dark:bg-slate-600' : ''
                        }`}
                >
                    {char}
                </span>
            );
        });
    };

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Hero */}
                <motion.div
                    className="text-center space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
                        Typing Speed Test
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Test your typing speed and accuracy in real-time
                    </p>
                </motion.div>

                {/* Main Test Area */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Test Content */}
                    <motion.div
                        className="lg:col-span-2 space-y-6"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        {/* Timer Selection */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Test Duration</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-3">
                                    {TIMER_OPTIONS.map((time) => (
                                        <button
                                            key={time}
                                            onClick={() => {
                                                setSelectedTime(time);
                                                setTimeLeft(time);
                                                resetTest();
                                            }}
                                            disabled={isActive}
                                            className={`px-4 py-2 rounded-lg font-semibold transition-all ${selectedTime === time
                                                ? 'bg-gradient-to-r from-pastel-purple-dark to-pastel-blue-dark text-white shadow-lg'
                                                : 'bg-white/50 dark:bg-slate-800/50 text-slate-900 dark:text-white hover:bg-white/70'
                                                }`}
                                        >
                                            {time}s
                                        </button>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Text Display */}
                        <Card className="min-h-48">
                            <CardContent className="pt-6">
                                <div className={`text-2xl leading-relaxed font-mono transition-all ${!isActive && !testComplete ? 'opacity-50' : 'opacity-100'
                                    }`}>
                                    {renderTestText()}
                                </div>
                                {!isActive && !testComplete && userInput === '' && (
                                    <div className="text-center mt-6 text-slate-500">
                                        Click "Start Test" to begin
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Input Area */}
                        <div className="space-y-3">
                            <input
                                ref={inputRef}
                                type="text"
                                value={userInput}
                                onChange={handleInputChange}
                                placeholder="Click 'Start' to begin typing..."
                                disabled={!isActive && !testComplete}
                                className="w-full px-4 py-3 rounded-xl border border-white/30 dark:border-white/10 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pastel-purple-dark disabled:opacity-50"
                            />
                        </div>

                        {/* Controls */}
                        <div className="flex gap-3 flex-wrap">
                            {!isActive && !testComplete ? (
                                <Button onClick={startTest} className="flex items-center gap-2">
                                    <Play size={20} />
                                    Start Test
                                </Button>
                            ) : isActive ? (
                                <Button
                                    onClick={() => {
                                        setIsActive(false);
                                        setTestComplete(true);
                                        calculateFinalStats();
                                    }}
                                    variant="destructive"
                                    className="flex items-center gap-2"
                                >
                                    <Square size={20} />
                                    Stop Test
                                </Button>
                            ) : null}

                            <Button
                                onClick={resetTest}
                                variant="outline"
                                className="flex items-center gap-2"
                            >
                                <RotateCcw size={20} />
                                Reset
                            </Button>
                        </div>
                    </motion.div>

                    {/* Stats Sidebar */}
                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        {/* Timer */}
                        <Card className="text-center">
                            <CardContent className="pt-8 pb-8">
                                <div className="text-6xl font-bold text-glow mb-2">
                                    {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    {isActive ? 'Time Remaining' : 'Time Left'}
                                </p>
                            </CardContent>
                        </Card>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-3">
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
                                    <div className="text-3xl font-bold text-pastel-pink-dark">
                                        {stats.errors}
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                                        Errors
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="text-center">
                                <CardContent className="pt-4 pb-4">
                                    <div className="text-3xl font-bold text-emerald-500">
                                        {Math.round(stats.rawWpm)}
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                                        Raw WPM
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Progress */}
                        <Card>
                            <CardContent className="pt-4 pb-4">
                                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                                    Progress
                                </p>
                                <div className="w-full bg-white/30 dark:bg-slate-700/30 rounded-full h-2">
                                    <motion.div
                                        className="bg-gradient-to-r from-pastel-purple-dark to-pastel-blue-dark h-2 rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{
                                            width: `${(userInput.length / testText.length) * 100}%`,
                                        }}
                                        transition={{ duration: 0.1 }}
                                    />
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                                    {userInput.length} / {testText.length}
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
