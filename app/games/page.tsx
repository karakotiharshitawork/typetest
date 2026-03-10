'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Zap, Trophy, Clock, Target } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

const GamesPage = () => {
    const [selectedGame, setSelectedGame] = useState<string | null>(null);
    const [gameScore, setGameScore] = useState(0);
    const [gameActive, setGameActive] = useState(false);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    const games = [
        {
            id: 'speed-word',
            title: 'Speed Word Game',
            description: 'Type falling words before they reach the bottom',
            icon: Zap,
            difficulty: 'Medium',
            instructions: [
                'Words fall from the top of the screen',
                'Type the complete word to destroy it',
                'Missing a word costs a life',
                'Beat your high score',
            ],
        },
        {
            id: 'reaction-typing',
            title: 'Reaction Typing Game',
            description: 'Test your reflexes with rapid-fire typing challenges',
            icon: Target,
            difficulty: 'Hard',
            instructions: [
                'Words appear randomly on the screen',
                'Type the word as fast as possible',
                'Bonus points for speed',
                ' 60-second time limit',
            ],
        },
        {
            id: 'memory-typing',
            title: 'Memory Typing Game',
            description: 'Memorize sequences and type them back',
            icon: Trophy,
            difficulty: 'Expert',
            instructions: [
                'Memorize the word sequence',
                'Type the words in the same order',
                'Sequence gets longer each level',
                'Challenge your memory',
            ],
        },
        {
            id: 'challenge-mode',
            title: 'Challenge Mode',
            description: 'Ultimate typing battle against AI or friends',
            icon: Clock,
            difficulty: 'Extreme',
            instructions: [
                'Endless paragraphs to type',
                'Maintain accuracy over 95%',
                'Compete on global leaderboard',
                'Daily and weekly challenges',
            ],
        },
    ];

    const GameComponent = ({ gameId }: { gameId: string }) => {
        switch (gameId) {
            case 'speed-word':
                return <SpeedWordGame onClose={() => setSelectedGame(null)} />;
            case 'reaction-typing':
                return <ReactionTypingGame onClose={() => setSelectedGame(null)} />;
            case 'memory-typing':
                return <MemoryTypingGame onClose={() => setSelectedGame(null)} />;
            case 'challenge-mode':
                return <ChallengeModeGame onClose={() => setSelectedGame(null)} />;
            default:
                return null;
        }
    };

    if (selectedGame) {
        return <GameComponent gameId={selectedGame} />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-cream to-white dark:from-slate-900 dark:to-slate-800">
            {/* Hero */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center"
            >
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pastel-purple-dark via-pastel-blue-dark to-pink-600 bg-clip-text text-transparent"
                >
                    Typing Games
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto"
                >
                    Master typing while having fun. Play engaging games designed to improve your speed and accuracy.
                </motion.p>
            </motion.section>

            {/* Games Grid */}
            <motion.section
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <div className="grid md:grid-cols-2 gap-8">
                    {games.map((game) => {
                        const Icon = game.icon;
                        return (
                            <motion.div key={game.id} variants={itemVariants}>
                                <Card className="h-full hover:shadow-glow-purple transition-all group overflow-hidden">
                                    <CardHeader>
                                        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-pastel-purple-light to-pastel-blue-light flex items-center justify-center mb-4 group-hover:shadow-glow-purple transition-all">
                                            <Icon className="w-7 h-7 text-pastel-purple-dark" />
                                        </div>
                                        <CardTitle className="text-2xl">{game.title}</CardTitle>
                                        <CardDescription>{game.description}</CardDescription>
                                        <div className="mt-4 inline-block px-3 py-1 bg-pastel-purple-light/30 rounded-full text-sm font-medium text-pastel-purple-dark">
                                            {game.difficulty}
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">How to Play:</p>
                                                <ul className="space-y-1">
                                                    {game.instructions.map((inst, idx) => (
                                                        <li key={idx} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                                                            <span className="text-pastel-purple-dark font-bold">•</span>
                                                            {inst}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <Button
                                                onClick={() => setSelectedGame(game.id)}
                                                variant="gradient"
                                                className="w-full mt-4"
                                            >
                                                Play Now
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.section>

            {/* Leaderboard Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <h2 className="text-4xl font-bold text-center mb-12">Top Players This Week</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {['Speed Word', 'Reaction Typing', 'Memory Typing', 'Challenge Mode'].map((game, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="p-6 bg-white/50 dark:bg-white/5 rounded-xl border border-pastel-purple-light/30 backdrop-blur-sm"
                        >
                            <h3 className="font-bold mb-4">{game}</h3>
                            {[1, 2, 3].map((rank) => (
                                <div key={rank} className="flex items-center justify-between text-sm py-2 border-b border-pastel-purple-light/10 last:border-0">
                                    <span>Player {rank}</span>
                                    <span className="font-bold text-pastel-purple-dark">{9999 - rank * 100}</span>
                                </div>
                            ))}
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Features Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <div className="bg-gradient-to-r from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-3xl p-12 border border-pastel-purple-light/30 backdrop-blur-sm">
                    <h2 className="text-3xl font-bold mb-8 text-center">Game Features</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'Real-Time Scoring', desc: 'Instant score updates and feedback' },
                            { title: 'Global Competition', desc: 'Compete with players worldwide' },
                            { title: 'Daily Challenges', desc: 'New challenges every day' },
                        ].map((feature, idx) => (
                            <div key={idx} className="text-center">
                                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-slate-300">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.section>
        </div>
    );
};

// Game Components
const SpeedWordGame = ({ onClose }: { onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full"
        >
            <h2 className="text-2xl font-bold mb-4">Speed Word Game</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">Game coming soon! Type when ready.</p>
            <div className="space-y-4">
                <div className="text-center p-8 bg-slate-100 dark:bg-slate-900 rounded-lg">
                    <p className="text-3xl font-bold text-pastel-purple-dark">READY?</p>
                </div>
                <Button onClick={onClose} variant="outline" className="w-full">
                    Back to Games
                </Button>
            </div>
        </motion.div>
    </div>
);

const ReactionTypingGame = ({ onClose }: { onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full"
        >
            <h2 className="text-2xl font-bold mb-4">Reaction Typing Game</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">Game coming soon! Type fast!</p>
            <div className="space-y-4">
                <div className="text-center p-8 bg-slate-100 dark:bg-slate-900 rounded-lg">
                    <p className="text-3xl font-bold text-pastel-purple-dark">GO!</p>
                </div>
                <Button onClick={onClose} variant="outline" className="w-full">
                    Back to Games
                </Button>
            </div>
        </motion.div>
    </div>
);

const MemoryTypingGame = ({ onClose }: { onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full"
        >
            <h2 className="text-2xl font-bold mb-4">Memory Typing Game</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">Game coming soon! Remember the words!</p>
            <div className="space-y-4">
                <div className="text-center p-8 bg-slate-100 dark:bg-slate-900 rounded-lg">
                    <p className="text-3xl font-bold text-pastel-purple-dark">MEMORIZE</p>
                </div>
                <Button onClick={onClose} variant="outline" className="w-full">
                    Back to Games
                </Button>
            </div>
        </motion.div>
    </div>
);

const ChallengeModeGame = ({ onClose }: { onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full"
        >
            <h2 className="text-2xl font-bold mb-4">Challenge Mode</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">Game coming soon! Ultimate challenge!</p>
            <div className="space-y-4">
                <div className="text-center p-8 bg-slate-100 dark:bg-slate-900 rounded-lg">
                    <p className="text-3xl font-bold text-pastel-purple-dark">CHALLENGE!</p>
                </div>
                <Button onClick={onClose} variant="outline" className="w-full">
                    Back to Games
                </Button>
            </div>
        </motion.div>
    </div>
);

export default GamesPage;
