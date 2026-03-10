'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Video, Link as LinkIcon, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const MediaPage = () => {
    const [selectedCategory, setSelectedCategory] = useState<'all' | 'blogs' | 'videos' | 'sources'>('all');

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

    const blogs = [
        {
            id: 1,
            title: 'The Science Behind Typing Speed Improvement',
            excerpt: 'Discover the neurological principles that govern typing skill development and how to optimize your practice.',
            author: 'Dr. Sarah Chen',
            date: '2024-12-15',
            category: 'Guide',
            image: '📚',
        },
        {
            id: 2,
            title: '10 Typing Habits That High Performers Share',
            excerpt: 'Learn the common practices of the fastest typists in the world and how you can adopt them.',
            author: 'Marcus Williams',
            date: '2024-12-10',
            category: 'Tips',
            image: '⚡',
        },
        {
            id: 3,
            title: 'Keyboard Selection Guide: Best Keyboards for Typing',
            excerpt: 'A comprehensive review of mechanical, membrane, and wireless keyboards optimized for typing speed.',
            author: 'Elena Rodriguez',
            date: '2024-12-05',
            category: 'Review',
            image: '⌨️',
        },
        {
            id: 4,
            title: 'Typing Technique: Touch Typing vs Hunt and Peck',
            excerpt: 'Understand the fundamental difference between typing methods and why touch typing is superior.',
            author: 'Alex Johnson',
            date: '2024-11-30',
            category: 'Tutorial',
            image: '📖',
        },
        {
            id: 5,
            title: 'Overcoming Common Typing Mistakes',
            excerpt: 'Identify and fix the most common typing errors that slow down your speed and reduce accuracy.',
            author: 'Sarah Chen',
            date: '2024-11-25',
            category: 'Tips',
            image: '🔧',
        },
        {
            id: 6,
            title: 'From 50 to 150 WPM: A Beginner\u0027s Transformation',
            excerpt: 'Real success story from a TypenTest user who tripled their typing speed in 3 months.',
            author: 'Featured User',
            date: '2024-11-20',
            category: 'Story',
            image: '🏆',
        },
    ];

    const videos = [
        {
            id: 1,
            title: 'Typing Technique Masterclass: Foundation to 100+ WPM',
            duration: '15:32',
            category: 'Tutorial',
            thumbnail: '🎬',
        },
        {
            id: 2,
            title: 'Touch Typing for Beginners: Complete Guide',
            duration: '22:15',
            category: 'Beginner',
            thumbnail: '👨‍🏫',
        },
        {
            id: 3,
            title: 'Keyboard Setup Optimization for Maximum Speed',
            duration: '8:47',
            category: 'Setup',
            thumbnail: '⚙️',
        },
        {
            id: 4,
            title: 'Advanced Typing: Reaching 150+ WPM',
            duration: '18:22',
            category: 'Advanced',
            thumbnail: '🚀',
        },
        {
            id: 5,
            title: 'Competitive Typing: Preparing for Speed Competitions',
            duration: '25:10',
            category: 'Competition',
            thumbnail: '🥇',
        },
        {
            id: 6,
            title: 'Ergonomics: Type Fast Without Injury',
            duration: '12:35',
            category: 'Health',
            thumbnail: '💪',
        },
    ];

    const sources = [
        {
            id: 1,
            title: 'The Typing.com Speed Test Research',
            description: 'Research on typing speed benchmarks across different demographics',
            url: 'https://www.typing.com',
            type: 'Research',
        },
        {
            id: 2,
            title: 'QWERTY vs Dvorak: A Study in Keyboard Layouts',
            description: 'Academic comparison of typing efficiency across different keyboard layouts',
            url: 'https://scholar.google.com',
            type: 'Academic',
        },
        {
            id: 3,
            title: 'The Practice Effect: Typing Speed Improvement Methods',
            description: 'Scientific analysis of the most effective typing improvement techniques',
            url: 'https://www.psycinfo.org',
            type: 'Research',
        },
        {
            id: 4,
            title: 'Mechanical Keyboards vs Membrane: Health and Performance Study',
            description: 'Research on how keyboard type affects typing speed and ergonomics',
            url: 'https://pubmed.ncbi.nlm.nih.gov',
            type: 'Scientific',
        },
        {
            id: 5,
            title: 'Touch Typing Standards and Best Practices (ANSI)',
            description: 'Official standards for touch typing methodology and practice',
            url: 'https://www.ansi.org',
            type: 'Standards',
        },
        {
            id: 6,
            title: 'Cognitive Load in Typing Practice (Wikipedia)',
            description: 'Overview of cognitive aspects of learning typing skills',
            url: 'https://en.wikipedia.org',
            type: 'Reference',
        },
    ];

    const allItems = [
        ...blogs.map(b => ({ ...b, type: 'blog' })),
        ...videos.map(v => ({ ...v, type: 'video' })),
        ...sources.map(s => ({ ...s, type: 'source' })),
    ];

    const filtered = selectedCategory === 'all'
        ? allItems
        : selectedCategory === 'blogs'
            ? blogs
            : selectedCategory === 'videos'
                ? videos
                : sources;

    return (
        <div className="min-h-screen bg-gradient-to-br from-cream to-white dark:from-slate-900 dark:to-slate-800">
            {/* Hero */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center"
            >
                <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pastel-purple-dark via-pastel-blue-dark to-pink-600 bg-clip-text text-transparent">
                    Learning Resources
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                    Comprehensive guides, video tutorials, and research articles to help you master typing
                </p>
            </motion.section>

            {/* Filter Buttons */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
                <div className="flex justify-center gap-4 flex-wrap">
                    {[
                        { label: 'All', value: 'all' },
                        { label: 'Blog Posts', value: 'blogs' },
                        { label: 'Videos', value: 'videos' },
                        { label: 'Sources', value: 'sources' },
                    ].map((filter) => (
                        <motion.button
                            key={filter.value}
                            onClick={() => setSelectedCategory(filter.value as any)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-6 py-2 rounded-full font-semibold transition-all ${selectedCategory === filter.value
                                    ? 'bg-pastel-purple-dark text-white shadow-glow-purple'
                                    : 'bg-white/50 dark:bg-white/5 border border-pastel-purple-light/30 text-slate-700 dark:text-slate-300'
                                }`}
                        >
                            {filter.label}
                        </motion.button>
                    ))}
                </div>
            </motion.section>

            {/* Blog Posts */}
            {(selectedCategory === 'all' || selectedCategory === 'blogs') && (
                <motion.section
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
                >
                    <h2 className="text-3xl font-bold mb-12">📚 Blog Posts</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {blogs.map((blog) => (
                            <motion.div key={blog.id} variants={itemVariants}>
                                <Card className="h-full hover:shadow-glow-purple transition-all group overflow-hidden">
                                    <CardHeader>
                                        <div className="text-4xl mb-4">{blog.image}</div>
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="flex-1">
                                                <CardTitle className="text-lg group-hover:text-pastel-purple-dark transition">{blog.title}</CardTitle>
                                                <CardDescription className="mt-2">{blog.excerpt}</CardDescription>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                            <div className="text-xs text-slate-500">
                                                <p className="font-semibold text-slate-600 dark:text-slate-400">{blog.author}</p>
                                                <p>{new Date(blog.date).toLocaleDateString()}</p>
                                            </div>
                                            <span className="px-3 py-1 bg-pastel-purple-light/30 rounded-full text-xs font-medium text-pastel-purple-dark">
                                                {blog.category}
                                            </span>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <Button variant="ghost" className="w-full justify-between group/btn">
                                            Read Article <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition" />
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            )}

            {/* Videos */}
            {(selectedCategory === 'all' || selectedCategory === 'videos') && (
                <motion.section
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
                >
                    <h2 className="text-3xl font-bold mb-12">🎬 Video Tutorials</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {videos.map((video) => (
                            <motion.div key={video.id} variants={itemVariants}>
                                <Card className="h-full hover:shadow-glow-purple transition-all group overflow-hidden">
                                    <CardHeader>
                                        <div className="w-full h-32 bg-gradient-to-br from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-lg flex items-center justify-center mb-4 text-5xl group-hover:scale-105 transition">
                                            {video.thumbnail}
                                        </div>
                                        <CardTitle className="text-lg">{video.title}</CardTitle>
                                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                            <span className="text-sm text-slate-500">⏱️ {video.duration}</span>
                                            <span className="px-3 py-1 bg-pastel-blue-light/30 rounded-full text-xs font-medium text-pastel-blue-dark">
                                                {video.category}
                                            </span>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <Button variant="gradient" className="w-full">
                                            Watch on YouTube
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            )}

            {/* External Sources */}
            {(selectedCategory === 'all' || selectedCategory === 'sources') && (
                <motion.section
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
                >
                    <h2 className="text-3xl font-bold mb-12">🔗 Research & Sources</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {sources.map((source) => (
                            <motion.div key={source.id} variants={itemVariants}>
                                <a
                                    href={source.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block"
                                >
                                    <Card className="h-full hover:shadow-glow-purple transition-all group cursor-pointer">
                                        <CardHeader>
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <CardTitle className="text-lg group-hover:text-pastel-purple-dark transition flex items-center gap-2">
                                                        <LinkIcon className="w-5 h-5 text-pastel-purple-dark" />
                                                        {source.title}
                                                    </CardTitle>
                                                    <CardDescription className="mt-2">{source.description}</CardDescription>
                                                </div>
                                            </div>
                                            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                                <span className="px-3 py-1 bg-pastel-purple-light/30 rounded-full text-xs font-medium text-pastel-purple-dark">
                                                    {source.type}
                                                </span>
                                            </div>
                                        </CardHeader>
                                    </Card>
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            )}

            {/* Call to Action */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center"
            >
                <div className="bg-gradient-to-r from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-3xl p-12 border border-pastel-purple-light/30 backdrop-blur-sm">
                    <h2 className="text-3xl font-bold mb-4">Ready to Learn?</h2>
                    <p className="text-slate-600 dark:text-slate-300 mb-8">
                        Start your typing improvement journey with our comprehensive resources
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button variant="gradient" size="lg">
                            Start Free Trial
                        </Button>
                        <Button variant="outline" size="lg">
                            View All Courses
                        </Button>
                    </div>
                </div>
            </motion.section>
        </div>
    );
};

export default MediaPage;
