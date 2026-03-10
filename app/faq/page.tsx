'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

const FAQPage = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqCategories = [
        {
            title: 'Getting Started',
            faqs: [
                {
                    q: 'How do I sign up for TypenTest?',
                    a: 'Click the "Sign Up" button in the top-right corner, enter your email and create a password, and you\'re ready to start! No credit card required for the free tier.',
                },
                {
                    q: 'Is TypenTest free?',
                    a: 'Yes! TypenTest offers a free tier with unlimited typing tests, basic analytics, and access to community features. Premium plans add advanced features like custom reports and theme customization.',
                },
                {
                    q: 'Can I use TypenTest offline?',
                    a: 'The web platform requires an internet connection, but we\'re developing a desktop app that includes offline functionality. Currently, results sync when you reconnect.',
                },
                {
                    q: 'Do I need to install anything?',
                    a: 'No installation needed! TypenTest is a web application that works in any modern browser. Just visit the site and start typing.',
                },
            ],
        },
        {
            title: 'Typing Tests',
            faqs: [
                {
                    q: 'What is WPM and how is it calculated?',
                    a: 'WPM stands for Words Per Minute. It\'s calculated as (total characters typed / 5) / minutes. Each "word" is considered 5 characters, and the calculation accounts for your accuracy.',
                },
                {
                    q: 'How long should my tests be?',
                    a: 'It depends on your goal! Beginners often start with 15-30 second tests, while advanced typists prefer 60-120 second tests. Longer tests provide more accurate speed measurements.',
                },
                {
                    q: 'Can I take multiple tests in a day?',
                    a: 'Absolutely! Take as many tests as you want. We recommend spacing them out to avoid fatigue. Your best score and average are tracked automatically.',
                },
                {
                    q: 'What do the different test difficulties mean?',
                    a: 'Tests vary by content: Common Words uses everyday vocabulary, Sentences use realistic text, and Paragraphs use complex, realistic passages. Difficulty increases as content becomes more challenging.',
                },
            ],
        },
        {
            title: 'Leaderboards & Rankings',
            faqs: [
                {
                    q: 'How are leaderboard rankings calculated?',
                    a: 'Rankings are based on your best WPM with 95%+ accuracy on tests of sufficient length. Different leaderboards show: Daily (best score today), Weekly (best score this week), Monthly, and All-time.',
                },
                {
                    q: 'Can I compare my stats with friends?',
                    a: 'Yes! Share your profile link with friends to compare stats. You can also challenge friends directly through our challenge system.',
                },
                {
                    q: 'Are leaderboards regional?',
                    a: 'We have global leaderboards and are rolling out regional leaderboards based on user location. You can also create private leaderboards with friends or colleagues.',
                },
                {
                    q: 'How often do leaderboards update?',
                    a: 'Leaderboards update in real-time. Your new test results appear immediately, and rankings recalculate instantly.',
                },
            ],
        },
        {
            title: 'Keyboard & Diagnostics',
            faqs: [
                {
                    q: 'What is the Keyboard Checker and how does it work?',
                    a: 'The Keyboard Checker is a diagnostic tool that detects hardware issues: stuck keys, missing key inputs, and latency problems. Press every key to test individual response times.',
                },
                {
                    q: 'What does latency mean in the keyboard test?',
                    a: 'Latency is the time between pressing a key and the computer registering it. High latency (>50ms) might indicate a wireless connection issue or keyboard problem.',
                },
                {
                    q: 'My keyboard has stuck key errors. What should I do?',
                    a: 'Stuck key errors mean a key isn\'t responding properly. Try cleaning around the key, check your keyboard connections, or test with a different keyboard to isolate the issue.',
                },
                {
                    q: 'Can I test multiple keyboards?',
                    a: 'Yes! Plug in different keyboards and run the checker on each. This helps identify which keyboard has issues.',
                },
            ],
        },
        {
            title: 'Account & Settings',
            faqs: [
                {
                    q: 'How do I change my password?',
                    a: 'Go to Account Settings > Security, click "Change Password", and enter your current and new passwords.',
                },
                {
                    q: 'Can I delete my account?',
                    a: 'Yes, but please note this is permanent. Go to Settings > Account, scroll to "Danger Zone", and click "Delete Account".',
                },
                {
                    q: 'How do I enable dark mode?',
                    a: 'Click the theme toggle in the top-right corner (Sun/Moon icon) to switch between light and dark modes. Your preference is saved.',
                },
                {
                    q: 'Can I export my data?',
                    a: 'Yes! Premium users can export all their typing data as CSV or PDF. Go to Dashboard > Export Data.',
                },
            ],
        },
        {
            title: 'Games & Gamification',
            faqs: [
                {
                    q: 'How do typing games help improve my skills?',
                    a: 'Games make learning fun while building muscle memory and reaction time. They target specific skills: speed, accuracy, and consistency in an engaging format.',
                },
                {
                    q: 'Are there achievements or badges?',
                    a: 'Yes! Unlock badges for milestones like "First 100 WPM", "Perfect Accuracy", "7-Day Streak", and many more. Achievements showcase your progress.',
                },
                {
                    q: 'What is a typing streak?',
                    a: 'A streak is consecutive days you complete at least one typing test. Your current and best streaks are displayed on your dashboard.',
                },
                {
                    q: 'Can I compete in real-time with friends?',
                    a: 'Yes! Invite friends to challenges and see who can type the fastest in real-time. Challenge results are saved to your profile.',
                },
            ],
        },
        {
            title: 'Technical Support',
            faqs: [
                {
                    q: 'Why isn\'t my data saving?',
                    a: 'Check your internet connection. If problems persist, try clearing your browser cache and cookies, or use a different browser.',
                },
                {
                    q: 'Is TypenTest available on mobile?',
                    a: 'TypenTest is optimized for mobile browsers, but external keyboard is recommended for tests. Native iOS and Android apps are coming soon.',
                },
                {
                    q: 'Which browsers does TypenTest support?',
                    a: 'We support Chrome, Firefox, Safari, and Edge (latest versions). For best performance, keep your browser updated.',
                },
                {
                    q: 'How do I report a bug?',
                    a: 'Email us at support@typentest.com with details about the issue, or use the Report Issue button in Settings.',
                },
            ],
        },
        {
            title: 'Pricing',
            faqs: [
                {
                    q: 'What\'s included in the free tier?',
                    a: 'Unlimited typing tests, basic analytics, keyboard checker, practice lessons, games access, and community leaderboard.',
                },
                {
                    q: 'What are the differences between plans?',
                    a: 'Free: Basic features. Pro: Advanced analytics, custom themes, 1-on-1 support, ad-free. Premium: Team management, API access, custom reports, dedicated account manager.',
                },
                {
                    q: 'Can I upgrade or downgrade anytime?',
                    a: 'Yes! Change your plan anytime from Account > Billing. Changes take effect immediately.',
                },
                {
                    q: 'Is there a refund policy?',
                    a: 'Yes, 30-day money-back guarantee on all paid plans. No questions asked.',
                },
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-cream to-white dark:from-slate-900 dark:to-slate-800">
            {/* Hero */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center"
            >
                <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pastel-purple-dark via-pastel-blue-dark to-pink-600 bg-clip-text text-transparent">
                    Frequently Asked Questions
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-300">
                    Find answers to common questions about TypenTest
                </p>
            </motion.section>

            {/* FAQ Sections */}
            <motion.section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                {faqCategories.map((category, categoryIdx) => (
                    <motion.div key={categoryIdx} className="mb-12">
                        <h2 className="text-2xl font-bold mb-6 text-pastel-purple-dark">{category.title}</h2>
                        <div className="space-y-4">
                            {category.faqs.map((faq, faqIdx) => {
                                const globalIdx = categoryIdx * 10 + faqIdx;
                                const isOpen = openIndex === globalIdx;

                                return (
                                    <motion.div key={faqIdx}>
                                        <Card
                                            className="cursor-pointer hover:shadow-glow-purple transition-all"
                                            onClick={() => setOpenIndex(isOpen ? null : globalIdx)}
                                        >
                                            <motion.div className="p-6">
                                                <div className="flex items-start justify-between gap-4">
                                                    <h3 className="font-semibold text-lg text-left flex-1">{faq.q}</h3>
                                                    <motion.div
                                                        animate={{ rotate: isOpen ? 180 : 0 }}
                                                        transition={{ duration: 0.3 }}
                                                    >
                                                        <ChevronDown className="w-5 h-5 text-pastel-purple-dark flex-shrink-0 mt-1" />
                                                    </motion.div>
                                                </div>

                                                <AnimatePresence>
                                                    {isOpen && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: 'auto' }}
                                                            exit={{ opacity: 0, height: 0 }}
                                                            transition={{ duration: 0.3 }}
                                                        >
                                                            <p className="text-slate-600 dark:text-slate-300 mt-4">{faq.a}</p>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </motion.div>
                                        </Card>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                ))}
            </motion.section>

            {/* Contact Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center"
            >
                <div className="bg-gradient-to-r from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-3xl p-12 border border-pastel-purple-light/30 backdrop-blur-sm">
                    <h2 className="text-3xl font-bold mb-4">Didn't find your answer?</h2>
                    <p className="text-slate-600 dark:text-slate-300 mb-8">
                        Contact our support team for help with any questions
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="mailto:support@typentest.com"
                            className="px-8 py-3 bg-pastel-purple-dark text-white rounded-lg hover:shadow-glow-purple transition-all"
                        >
                            Email Support
                        </a>
                        <a
                            href="#"
                            className="px-8 py-3 border border-pastel-purple-dark text-pastel-purple-dark rounded-lg hover:bg-pastel-purple-light/10 transition-all"
                        >
                            Live Chat
                        </a>
                    </div>
                </div>
            </motion.section>
        </div>
    );
};

export default FAQPage;
