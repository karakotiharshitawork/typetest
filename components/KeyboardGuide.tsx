'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { BookOpen, Gamepad2, Target, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function KeyboardGuide() {
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    const fingerGuide = [
        {
            finger: 'Left Pinky',
            keys: 'Q, A, Z',
            color: 'bg-red-100 dark:bg-red-900',
            textColor: 'text-red-700 dark:text-red-300',
        },
        {
            finger: 'Left Ring',
            keys: 'W, S, X',
            color: 'bg-orange-100 dark:bg-orange-900',
            textColor: 'text-orange-700 dark:text-orange-300',
        },
        {
            finger: 'Left Middle',
            keys: 'E, D, C',
            color: 'bg-yellow-100 dark:bg-yellow-900',
            textColor: 'text-yellow-700 dark:text-yellow-300',
        },
        {
            finger: 'Left Index',
            keys: 'R, F, V, T, G, B',
            color: 'bg-green-100 dark:bg-green-900',
            textColor: 'text-green-700 dark:text-green-300',
        },
        {
            finger: 'Right Index',
            keys: 'Y, H, N, U, J, M',
            color: 'bg-blue-100 dark:bg-blue-900',
            textColor: 'text-blue-700 dark:text-blue-300',
        },
        {
            finger: 'Right Middle',
            keys: 'I, K, ,',
            color: 'bg-indigo-100 dark:bg-indigo-900',
            textColor: 'text-indigo-700 dark:text-indigo-300',
        },
        {
            finger: 'Right Ring',
            keys: 'O, L, .',
            color: 'bg-purple-100 dark:bg-purple-900',
            textColor: 'text-purple-700 dark:text-purple-300',
        },
        {
            finger: 'Right Pinky',
            keys: 'P, ; , ',
            color: 'bg-pink-100 dark:bg-pink-900',
            textColor: 'text-pink-700 dark:text-pink-300',
        },
    ];

    const resources = [
        {
            title: 'Typing Fundamentals',
            desc: 'Learn proper finger placement and posture',
            icon: BookOpen,
            link: '/media',
            color: 'from-pastel-blue-light to-pastel-purple-light',
        },
        {
            title: 'Practice Lessons',
            desc: 'Interactive lessons for all skill levels',
            icon: Target,
            link: '/practice',
            color: 'from-pastel-purple-light to-pink-200',
        },
        {
            title: 'Typing Games',
            desc: 'Make learning fun with mini-games',
            icon: Gamepad2,
            link: '/games',
            color: 'from-pink-200 to-pastel-blue-light',
        },
    ];

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Learn Proper Typing Technique</h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Master touch typing with the QWERTY keyboard layout. Learn which fingers control which keys.
                </p>
            </motion.div>

            {/* Keyboard Finger Guide */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-16 p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-2xl border border-pastel-purple-light/30"
            >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {fingerGuide.map((item, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            initial="hidden"
                            whileInView="visible"
                            transition={{ delay: idx * 0.1 }}
                            className={`p-4 rounded-xl border-2 transition-all hover:shadow-glow-purple ${item.color}`}
                        >
                            <h3 className={`text-sm font-bold mb-2 ${item.textColor}`}>{item.finger}</h3>
                            <p className={`text-xs font-mono ${item.textColor}`}>{item.keys}</p>
                        </motion.div>
                    ))}
                </div>

                {/* QWERTY Visualization */}
                <div className="bg-white dark:bg-slate-700 p-6 rounded-xl border border-slate-300 dark:border-slate-600">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 font-semibold">QWERTY Keyboard Layout</p>
                    <div className="space-y-2 font-mono text-sm">
                        <div className="flex gap-1 justify-center">
                            {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map((key) => (
                                <div
                                    key={key}
                                    className="w-10 h-10 flex items-center justify-center bg-slate-200 dark:bg-slate-600 rounded-lg border border-slate-400 dark:border-slate-500 font-bold"
                                >
                                    {key}
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-1 justify-center ml-5">
                            {['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'].map((key) => (
                                <div
                                    key={key}
                                    className="w-10 h-10 flex items-center justify-center bg-slate-200 dark:bg-slate-600 rounded-lg border border-slate-400 dark:border-slate-500 font-bold"
                                >
                                    {key}
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-1 justify-center ml-10">
                            {['Z', 'X', 'C', 'V', 'B', 'N', 'M'].map((key) => (
                                <div
                                    key={key}
                                    className="w-10 h-10 flex items-center justify-center bg-slate-200 dark:bg-slate-600 rounded-lg border border-slate-400 dark:border-slate-500 font-bold"
                                >
                                    {key}
                                </div>
                            ))}
                        </div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 text-center">
                        Your fingers should rest on the home row (A S D F G H J K L) for optimal speed and accuracy.
                    </p>
                </div>
            </motion.div>

            {/* Learning Resources */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-16"
            >
                <h3 className="text-2xl font-bold text-center mb-12">Master Your Skills</h3>
                <div className="grid md:grid-cols-3 gap-6">
                    {resources.map((resource, idx) => {
                        const Icon = resource.icon;
                        return (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Link href={resource.link}>
                                    <Card className="h-full group cursor-pointer hover:shadow-glow-purple transition-all bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
                                        <CardHeader>
                                            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${resource.color} flex items-center justify-center mb-4 group-hover:shadow-glow-purple`}>
                                                <Icon className="w-6 h-6 text-pastel-purple-dark" />
                                            </div>
                                            <CardTitle>{resource.title}</CardTitle>
                                            <CardDescription>{resource.desc}</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <Button variant="ghost" className="gap-2">
                                                Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Tips Section */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-r from-pastel-purple-light/20 to-pastel-blue-light/20 p-8 rounded-2xl border border-pastel-purple-light/30"
            >
                <h3 className="text-2xl font-bold mb-6">Pro Typing Tips</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    {[
                        { title: 'Posture', desc: 'Keep your back straight and wrists elevated. Rest your feet flat on the floor.' },
                        { title: 'Finger Position', desc: 'Place your fingers on the home row (ASDFGHJKL). This is your typing foundation.' },
                        { title: 'Rhythm', desc: 'Type with consistent rhythm. Speed comes naturally when accuracy is prioritized.' },
                        { title: 'Practice Daily', desc: 'Regular practice for 15-30 minutes daily is more effective than long sessions.' },
                    ].map((tip, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <h4 className="font-bold text-lg mb-2 text-pastel-purple-dark">{tip.title}</h4>
                            <p className="text-slate-700 dark:text-slate-300">{tip.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
