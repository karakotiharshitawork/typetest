'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Copy, Check } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

const SHORTCUTS = [
    {
        category: 'Windows/Linux Navigation',
        items: [
            { keys: 'Ctrl + A', description: 'Select all' },
            { keys: 'Ctrl + C', description: 'Copy selected text' },
            { keys: 'Ctrl + X', description: 'Cut selected text' },
            { keys: 'Ctrl + V', description: 'Paste from clipboard' },
            { keys: 'Ctrl + Z', description: 'Undo last action' },
            { keys: 'Ctrl + Y', description: 'Redo action' },
            { keys: 'Ctrl + F', description: 'Find text' },
        ],
    },
    {
        category: 'Mac Navigation',
        items: [
            { keys: 'Cmd + A', description: 'Select all' },
            { keys: 'Cmd + C', description: 'Copy selected text' },
            { keys: 'Cmd + X', description: 'Cut selected text' },
            { keys: 'Cmd + V', description: 'Paste from clipboard' },
            { keys: 'Cmd + Z', description: 'Undo last action' },
            { keys: 'Cmd + Y', description: 'Redo action' },
            { keys: 'Cmd + F', description: 'Find text' },
        ],
    },
    {
        category: 'Developer Shortcuts',
        items: [
            { keys: 'Ctrl + `', description: 'Toggle terminal (VS Code)' },
            { keys: 'Ctrl + /', description: 'Toggle comment' },
            { keys: 'Alt + Up/Down', description: 'Move line up/down' },
            { keys: 'Ctrl + D', description: 'Select word (VS Code)' },
            { keys: 'F5', description: 'Debug/Run' },
            { keys: 'Ctrl + Shift + D', description: 'Duplicate line' },
        ],
    },
];

export default function ShortcutsPage() {
    const [search, setSearch] = useState('');
    const [copied, setCopied] = useState<string | null>(null);

    const filteredShortcuts = SHORTCUTS.map((category) => ({
        ...category,
        items: category.items.filter(
            (item) =>
                item.keys.toLowerCase().includes(search.toLowerCase()) ||
                item.description.toLowerCase().includes(search.toLowerCase())
        ),
    })).filter((cat) => cat.items.length > 0);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(text);
        setTimeout(() => setCopied(null), 2000);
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
                        Keyboard Shortcuts
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Master essential keyboard shortcuts to boost your productivity
                    </p>
                </motion.div>

                {/* Search */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Input
                        placeholder="Search shortcuts..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        icon={<Search size={20} />}
                    />
                </motion.div>

                {/* Shortcuts Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, staggerChildren: 0.1 }}
                >
                    {filteredShortcuts.length > 0 ? (
                        filteredShortcuts.map((category) => (
                            <motion.div key={category.category}>
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg">{category.category}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        {category.items.map((item, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center justify-between p-3 rounded-lg bg-slate-100 dark:bg-slate-800 group hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                            >
                                                <div className="flex-1">
                                                    <div className="font-mono font-semibold text-pastel-purple-dark dark:text-pastel-purple-light text-sm">
                                                        {item.keys}
                                                    </div>
                                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                                                        {item.description}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => copyToClipboard(item.keys)}
                                                    className="ml-2 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    {copied === item.keys ? (
                                                        <Check size={18} className="text-green-500" />
                                                    ) : (
                                                        <Copy size={18} className="text-slate-600 dark:text-slate-400 hover:text-pastel-purple-dark" />
                                                    )}
                                                </button>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <p className="text-slate-600 dark:text-slate-400">
                                No shortcuts found matching "{search}"
                            </p>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
