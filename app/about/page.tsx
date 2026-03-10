'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Zap, Globe, Award, Heart } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

const AboutPage = () => {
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

    const team = [
        { name: 'Alex Johnson', role: 'Founder & CEO', bio: 'Former competitive typer with 180 WPM' },
        { name: 'Sarah Chen', role: 'CTO', bio: 'Full-stack engineer with passion for performance' },
        { name: 'Marcus Williams', role: 'Head of Design', bio: 'UI/UX specialist focused on user experience' },
        { name: 'Elena Rodriguez', role: 'Head of Content', bio: 'Educator creating engaging learning resources' },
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
                    About TypenTest
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                    We believe everyone should be able to type fast, accurately, and confidently. TypenTest is on a mission to help millions of people improve their typing skills.
                </p>
            </motion.section>

            {/* Mission Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div>
                        <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                            TypenTest was founded on the belief that typing is a fundamental skill that impacts productivity, efficiency, and confidence in the digital age.
                        </p>
                        <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                            We created TypenTest to make typing practice engaging, effective, and accessible to everyone—whether you're a student, developer, or office professional.
                        </p>
                        <p className="text-lg text-slate-600 dark:text-slate-300">
                            Our platform combines science-backed learning methodology with modern design to create an experience that's both fun and results-driven.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="bg-gradient-to-br from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-3xl p-12 border border-pastel-purple-light/30 backdrop-blur-sm text-center"
                    >
                        <Zap className="w-16 h-16 text-pastel-purple-dark mx-auto mb-4" />
                        <p className="text-2xl font-bold">TypenTest: Master Your Typing</p>
                    </motion.div>
                </div>
            </motion.section>

            {/* Core Values */}
            <motion.section
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <h2 className="text-4xl font-bold text-center mb-12">Our Core Values</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: Target,
                            title: 'Excellence',
                            description: 'We strive for the highest quality in every aspect of TypenTest, from code to design to user experience.',
                        },
                        {
                            icon: Users,
                            title: 'Community',
                            description: 'We believe in building a supportive community where learners can grow together and celebrate achievements.',
                        },
                        {
                            icon: Globe,
                            title: 'Accessibility',
                            description: 'Typing skills should be accessible to everyone. We keep TypenTest free and available worldwide.',
                        },
                        {
                            icon: Heart,
                            title: 'Passion',
                            description: 'Our team is passionate about typing and are dedicated to helping users become faster, more confident typists.',
                        },
                        {
                            icon: Award,
                            title: 'Innovation',
                            description: 'We continuously innovate with new features, games, and learning methods to keep the platform engaging.',
                        },
                        {
                            icon: Zap,
                            title: 'Performance',
                            description: 'Speed and responsiveness matter. We optimize everything to provide a smooth, fast experience.',
                        },
                    ].map((value, idx) => {
                        const Icon = value.icon;
                        return (
                            <motion.div key={idx} variants={itemVariants}>
                                <Card className="h-full text-center hover:shadow-glow-purple transition-all">
                                    <CardHeader>
                                        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-pastel-purple-light to-pastel-blue-light flex items-center justify-center mx-auto mb-4">
                                            <Icon className="w-7 h-7 text-pastel-purple-dark" />
                                        </div>
                                        <CardTitle>{value.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-slate-600 dark:text-slate-300">{value.description}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.section>

            {/* Timeline */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <h2 className="text-4xl font-bold text-center mb-12">Our Journey</h2>
                <div className="space-y-8">
                    {[
                        { year: '2020', title: 'Founded', description: 'TypenTest begins as a side project' },
                        { year: '2021', title: 'Beta Launch', description: 'First 1000 users join the platform' },
                        { year: '2022', title: 'Growth', description: 'Reached 50,000+ monthly active users' },
                        { year: '2023', title: 'Expansion', description: 'Launched games, leaderboards, and analytics' },
                        { year: '2024', title: 'Scaling', description: 'Reached 500,000+ users, raised funding' },
                        { year: '2025', title: 'Evolution', description: 'Launched mobile apps and team features' },
                    ].map((milestone, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ x: 10 }}
                            className="flex gap-6 items-start"
                        >
                            <div className="w-24 flex-shrink-0 pt-1">
                                <p className="text-2xl font-bold text-pastel-purple-dark">{milestone.year}</p>
                            </div>
                            <div className="flex-1 pb-8 border-l-2 border-pastel-purple-light/30 pl-6 relative">
                                <div className="absolute w-4 h-4 rounded-full bg-pastel-purple-dark -left-2.5 top-1" />
                                <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                                <p className="text-slate-600 dark:text-slate-300">{milestone.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Team */}
            <motion.section
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <h2 className="text-4xl font-bold text-center mb-12">Meet Our Team</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, idx) => (
                        <motion.div key={idx} variants={itemVariants}>
                            <Card className="text-center hover:shadow-glow-purple transition-all">
                                <CardHeader>
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pastel-purple-dark to-pastel-blue-dark mx-auto mb-4" />
                                    <CardTitle>{member.name}</CardTitle>
                                    <CardDescription className="text-pastel-purple-dark font-semibold">{member.role}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">{member.bio}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Impact Stats */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <h2 className="text-4xl font-bold text-center mb-12">Our Impact</h2>
                <div className="grid md:grid-cols-4 gap-8">
                    {[
                        { stat: '1M+', label: 'Total Tests Completed' },
                        { stat: '500K+', label: 'Active Users' },
                        { stat: '50+', label: 'Countries' },
                        { stat: '99.9%', label: 'Uptime' },
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="text-center p-8 bg-gradient-to-br from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-2xl border border-pastel-purple-light/30"
                        >
                            <p className="text-4xl font-bold text-pastel-purple-dark mb-2">{item.stat}</p>
                            <p className="text-slate-600 dark:text-slate-300">{item.label}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* CTA */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center"
            >
                <h2 className="text-4xl font-bold mb-6">Join Our Community</h2>
                <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
                    Help us improve typing for millions of people
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="gradient" size="lg">
                        Start Typing Today
                    </Button>
                    <Button variant="outline" size="lg">
                        Contact Us
                    </Button>
                </div>
            </motion.section>
        </div>
    );
};

export default AboutPage;
