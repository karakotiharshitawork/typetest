'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FingerPlacementGuideProps {
    variant?: 'compact' | 'full' | 'float';
}

// Finger groups for the component

export default function FingerPlacementGuide({ variant = 'full' }: FingerPlacementGuideProps) {
    const [expandedFinger, setExpandedFinger] = useState<string | null>(null);

    const fingerGroups = [
        { name: 'Left Pinky', color: 'bg-red-400', keys: ['1', 'Q', 'A', 'Z'] },
        { name: 'Left Ring', color: 'bg-orange-400', keys: ['2', 'W', 'S', 'X'] },
        { name: 'Left Middle', color: 'bg-yellow-400', keys: ['3', 'E', 'D', 'C'] },
        { name: 'Left Index', color: 'bg-green-400', keys: ['4', '5', 'R', 'T', 'F', 'G', 'V', 'B'] },
        { name: 'Right Index', color: 'bg-cyan-400', keys: ['6', '7', 'Y', 'U', 'H', 'J', 'N', 'M'] },
        { name: 'Right Middle', color: 'bg-blue-400', keys: ['8', 'I', 'K', ','] },
        { name: 'Right Ring', color: 'bg-purple-400', keys: ['9', 'O', 'L', '.'] },
        { name: 'Right Pinky', color: 'bg-pink-400', keys: ['0', 'P', ';', '/', "'"] },
    ];

    if (variant === 'compact') {
        return (
            <div className="grid grid-cols-4 gap-2">
                {fingerGroups.map((group) => (
                    <Card key={group.name} className="p-2 text-center">
                        <div className={`${group.color} text-white px-2 py-1 rounded text-xs font-bold mb-1`}>
                            {group.name.split(' ')[1]}
                        </div>
                        <div className="text-xs font-mono text-slate-600 dark:text-slate-300">
                            {group.keys.join(' ')}
                        </div>
                    </Card>
                ))}
            </div>
        );
    }

    if (variant === 'float') {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="fixed bottom-4 right-4 max-w-xs z-40"
            >
                <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-pastel-purple-light/30">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm">🎮 Finger Guide</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 max-h-64 overflow-y-auto">
                        {fingerGroups.map((group) => (
                            <div key={group.name} className={`${group.color} text-white rounded p-2 text-xs`}>
                                <div className="font-bold mb-1">{group.name}</div>
                                <div className="font-mono">{group.keys.join(' ')}</div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </motion.div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="space-y-3">
                {fingerGroups.map((group, idx) => (
                    <motion.div
                        key={group.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                    >
                        <button
                            onClick={() => setExpandedFinger(expandedFinger === group.name ? null : group.name)}
                            className="w-full p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-6 h-6 rounded-full ${group.color}`}></div>
                                <span className="font-semibold text-slate-900 dark:text-white">{group.name}</span>
                            </div>
                            {expandedFinger === group.name ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>

                        {expandedFinger === group.name && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="mt-2 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700"
                            >
                                <div className="space-y-2">
                                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                                        Press these keys with your {group.name.toLowerCase()}:
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {group.keys.map((key) => (
                                            <motion.div
                                                key={key}
                                                whileHover={{ scale: 1.1 }}
                                                className={`${group.color} text-white w-10 h-10 rounded flex items-center justify-center font-bold cursor-pointer shadow-lg`}
                                            >
                                                {key}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
