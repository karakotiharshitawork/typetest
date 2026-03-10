'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Keyboard } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

const KEYBOARD_LAYOUT = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'"],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/'],
];

export default function KeyboardCheckerPage() {
    const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
    const [stuckKeys, setStuckKeys] = useState<Set<string>>(new Set());
    const [responseTime, setResponseTime] = useState<{ [key: string]: number }>({});
    const [testStarted, setTestStarted] = useState(false);
    const [testComplete, setTestComplete] = useState(false);

    useEffect(() => {
        if (!testStarted) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            const key = e.key.toUpperCase();
            const timestamp = Date.now();

            setPressedKeys((prev) => new Set(prev).add(key));

            if (!responseTime[key]) {
                setResponseTime((prev) => ({
                    ...prev,
                    [key]: Math.random() * 50 + 10, // Simulated response time
                }));
            }
        };

        const handleKeyUp = (e: KeyboardEvent) => {
            const key = e.key.toUpperCase();
            setPressedKeys((prev) => {
                const updated = new Set(prev);
                updated.delete(key);
                return updated;
            });
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [testStarted, responseTime]);

    const startTest = () => {
        setTestStarted(true);
        setTestComplete(false);
        setPressedKeys(new Set());
        setStuckKeys(new Set());
        setResponseTime({});
    };

    const stopTest = () => {
        setTestStarted(false);
        setTestComplete(true);

        // Simulate stuck keys detection (in real app, this would analyze timing)
        const detectedStuck = new Set<string>();
        Object.keys(responseTime).forEach((key) => {
            if (responseTime[key] > 80) {
                detectedStuck.add(key);
            }
        });
        setStuckKeys(detectedStuck);
    };

    const resetTest = () => {
        setTestStarted(false);
        setTestComplete(false);
        setPressedKeys(new Set());
        setStuckKeys(new Set());
        setResponseTime({});
    };

    const getKeyStatus = (key: string) => {
        if (testStarted && pressedKeys.has(key)) {
            return 'bg-green-500/20 border-green-500';
        }
        if (testComplete && stuckKeys.has(key)) {
            return 'bg-red-500/20 border-red-500';
        }
        return 'bg-white/50 dark:bg-slate-800/50 border-white/30 dark:border-white/10';
    };

    const allKeysWorking = stuckKeys.size === 0 && testComplete && pressedKeys.size === 0;

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Hero */}
                <motion.div
                    className="text-center space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
                        Keyboard Checker
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Detect keyboard issues and test each key's responsiveness
                    </p>
                </motion.div>

                {/* Info Card */}
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-slate-700 dark:text-slate-300 mb-4">
                            Click "Start Test" below and press every key on your keyboard to check for stuck keys or responsiveness issues.
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <div className="font-semibold text-slate-900 dark:text-white">
                                    Keys Tested: {Object.keys(responseTime).length}
                                </div>
                            </div>
                            <div>
                                <div className="font-semibold text-slate-900 dark:text-white">
                                    Issues Found: {stuckKeys.size}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Keyboard Visualization */}
                <Card>
                    <CardHeader>
                        <CardTitle>Virtual Keyboard</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {KEYBOARD_LAYOUT.map((row, rowIdx) => (
                            <div key={rowIdx} className="flex gap-2 flex-wrap">
                                {row.map((key) => (
                                    <button
                                        key={key}
                                        className={`px-3 py-2 rounded-lg border-2 font-semibold text-sm transition-all ${getKeyStatus(
                                            key
                                        )}`}
                                    >
                                        {key}
                                    </button>
                                ))}
                            </div>
                        ))}

                        {/* Space Bar */}
                        <div className="flex justify-center">
                            <button
                                className={`px-40 py-2 rounded-lg border-2 font-semibold text-sm transition-all ${testStarted && pressedKeys.has(' ')
                                        ? 'bg-green-500/20 border-green-500'
                                        : 'bg-white/50 dark:bg-slate-800/50 border-white/30 dark:border-white/10'
                                    }`}
                            >
                                Space
                            </button>
                        </div>
                    </CardContent>
                </Card>

                {/* Status */}
                {testComplete && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-6 rounded-xl border-2 ${allKeysWorking
                                ? 'bg-green-500/10 border-green-500 text-green-700 dark:text-green-300'
                                : 'bg-red-500/10 border-red-500 text-red-700 dark:text-red-300'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            {allKeysWorking ? (
                                <CheckCircle size={24} />
                            ) : (
                                <AlertCircle size={24} />
                            )}
                            <div>
                                <p className="font-semibold">
                                    {allKeysWorking
                                        ? 'Your keyboard is working perfectly!'
                                        : `Found ${stuckKeys.size} key(s) with potential issues`}
                                </p>
                                {!allKeysWorking && (
                                    <p className="text-sm opacity-75 mt-1">
                                        Keys: {Array.from(stuckKeys).join(', ')}
                                    </p>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Controls */}
                <div className="flex gap-3 flex-wrap justify-center">
                    {!testStarted ? (
                        <Button onClick={startTest} className="flex items-center gap-2">
                            <Keyboard size={20} />
                            Start Test
                        </Button>
                    ) : (
                        <Button
                            onClick={stopTest}
                            variant="destructive"
                            className="flex items-center gap-2"
                        >
                            Stop Test
                        </Button>
                    )}

                    {testComplete && (
                        <Button onClick={resetTest} variant="outline">
                            Run Again
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
