'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Zap,
    Eye,
    Trophy,
    Keyboard,
    TrendingUp,
    Gamepad2,
    Code,
    Target,
    BarChart3,
    Users,
    Star,
    Lock,
    Bell,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

const FeaturesPage = () => {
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

    const features = [
        {
            icon: Zap,
            title: 'Real-Time Typing Test',
            description: 'Advanced typing engine with live WPM and accuracy tracking. Test your speed with multiple duration options: 15s, 30s, 60s, or 120s tests.',
            points: [
                'Live WPM counter',
                'Real-time accuracy tracking',
                'Mistake highlighting',
                'Animated typing cursor',
                'Instant results',
            ],
        },
        {
            icon: Eye,
            title: 'Accuracy Tracking',
            description: 'Detailed accuracy analysis with error detection and correction. Track every keystroke and identify your typing patterns.',
            points: [
                'Character-by-character analysis',
                'Error frequency detection',
                'Consistency scoring',
                'Performance trends',
                'Mistake patterns',
            ],
        },
        {
            icon: Trophy,
            title: 'Global Leaderboard',
            description: 'Compete with millions of users worldwide. See where you rank and push for the top position.',
            points: [
                'Daily rankings',
                'Weekly competitions',
                'Monthly leaderboard',
                'All-time records',
                'Regional rankings',
            ],
        },
        {
            icon: Keyboard,
            title: 'Keyboard Diagnostics',
            description: 'Interactive keyboard health checker. Detect stuck keys, missing inputs, and latency issues in real-time.',
            points: [
                'Key press visualization',
                'Stuck key detection',
                'Latency analysis',
                'Response time tracking',
                'Complete keyboard layout',
            ],
        },
        {
            icon: TrendingUp,
            title: 'Performance Analytics',
            description: 'Comprehensive analytics dashboard with charts and insights. Track your improvement over time with detailed metrics.',
            points: [
                'WPM trends',
                'Accuracy charts',
                'Progress graphs',
                'Daily statistics',
                'Improvement tracking',
            ],
        },
        {
            icon: Gamepad2,
            title: 'Typing Games',
            description: 'Gamified typing practice with 3+ engaging mini-games. Make learning fun while improving your skills.',
            points: [
                'Speed Word Game',
                'Reaction Typing Game',
                'Memory Typing Game',
                'Challenge Mode',
                'Score tracking',
            ],
        },
        {
            icon: Code,
            title: 'Developer Mode',
            description: 'Special typing challenges for developers. Learn programming shortcuts and improve your coding workflow.',
            points: [
                'Code snippet typing',
                'Keyboard shortcut training',
                'IDE command practice',
                'Terminal command typing',
                'Developer resources',
            ],
        },
        {
            icon: Target,
            title: 'Structured Learning',
            description: 'Progressive lessons from beginner to advanced. Master typing with our carefully designed curriculum.',
            points: [
                'Home row drills',
                'Word practice',
                'Sentence typing',
                'Paragraph exercises',
                'Difficulty levels',
            ],
        },
        {
            icon: BarChart3,
            title: 'Detailed Reports',
            description: 'Export comprehensive typing reports with all your metrics and performance data.',
            points: [
                'Custom date ranges',
                'Export to PDF/CSV',
                'Comparison analysis',
                'Achievement badges',
                'Progress certificates',
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-cream to-white dark:from-slate-900 dark:to-slate-800">
            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <div className="text-center mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pastel-purple-dark via-pastel-blue-dark to-pink-600 bg-clip-text text-transparent"
                    >
                        Platform Features
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto"
                    >
                        Everything you need to master typing and improve your skills. Experience advanced analytics, gamified learning, and competitive features.
                    </motion.p>
                </div>

                {/* Features Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div key={index} variants={itemVariants}>
                                <Card className="h-full hover:shadow-glow-purple transition-all duration-300 group">
                                    <CardHeader>
                                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pastel-purple-light to-pastel-blue-light flex items-center justify-center mb-4 group-hover:shadow-glow-purple transition-all">
                                            <Icon className="w-6 h-6 text-pastel-purple-dark" />
                                        </div>
                                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                                        <CardDescription>{feature.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-2">
                                            {feature.points.map((point, idx) => (
                                                <li key={idx} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-pastel-purple-dark" />
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </motion.section>

            {/* Integration Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Advanced Integrations</h2>
                    <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                        Connect with your favorite tools and platforms
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    {[
                        { title: 'Cloud Sync', description: 'Your data synced across all devices' },
                        { title: 'API Access', description: 'Build custom applications with our API' },
                        { title: 'Social Share', description: 'Share achievements on social media' },
                        { title: 'Data Export', description: 'Export all your data in multiple formats' },
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="p-6 bg-white/50 dark:bg-white/5 rounded-2xl border border-pastel-purple-light/30 backdrop-blur-sm"
                        >
                            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                            <p className="text-slate-600 dark:text-slate-300">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Pricing Features */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">All Features Included</h2>
                    <p className="text-slate-600 dark:text-slate-300">Start free, upgrade anytime</p>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        { name: 'Free', features: ['Unlimited typing tests', 'Basic analytics', 'Community leaderboard'] },
                        {
                            name: 'Pro',
                            features: [
                                'All free features',
                                'Advanced analytics',
                                'Custom themes',
                                'Priority support',
                                'Ad-free experience',
                            ],
                        },
                        {
                            name: 'Premium',
                            features: [
                                'All Pro features',
                                'API access',
                                'Custom reports',
                                'Team management',
                                'Dedicated account manager',
                            ],
                        },
                    ].map((plan, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className="p-8 rounded-2xl bg-gradient-to-br from-pastel-purple-light/20 to-pastel-blue-light/20 border border-pastel-purple-light/30 backdrop-blur-sm text-center"
                        >
                            <h3 className="text-2xl font-bold mb-6">{plan.name}</h3>
                            <ul className="space-y-3 mb-8 text-left">
                                {plan.features.map((feat, i) => (
                                    <li key={i} className="flex items-center gap-2">
                                        <Star className="w-4 h-4 text-pastel-purple-dark" />
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                            <Button variant="gradient" className="w-full">
                                Choose Plan
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* CTA Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center"
            >
                <h2 className="text-4xl font-bold mb-6">Ready to Improve Your Typing?</h2>
                <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
                    Join thousands of users improving their typing skills every day
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="gradient" size="lg">
                        Start Free Today
                    </Button>
                    <Button variant="outline" size="lg">
                        Learn More
                    </Button>
                </div>
            </motion.section>
        </div>
    );
};

export default FeaturesPage;
