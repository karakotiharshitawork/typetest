'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, ChevronDown } from 'lucide-react';
import Button from '@/components/ui/Button';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    const dropdowns = {
        features: [
            { label: 'Typing Test', href: '/typing-test' },
            { label: 'Practice Mode', href: '/practice' },
            { label: 'Analytics', href: '/dashboard' },
            { label: 'Leaderboard', href: '/leaderboard' },
            { label: 'Keyboard Checker', href: '/keyboard-checker' },
            { label: 'Shortcut Trainer', href: '/shortcuts' },
        ],
        learn: [
            { label: 'Typing Guide', href: '/media' },
            { label: 'Tips & Tricks', href: '/media' },
            { label: 'Keyboard Layouts', href: '/media' },
            { label: 'Productivity Guide', href: '/media' },
        ],
        media: [
            { label: 'Blog Posts', href: '/media' },
            { label: 'Video Tutorials', href: '/media' },
            { label: 'Research & Sources', href: '/media' },
            { label: 'Case Studies', href: '/media' },
        ],
        games: [
            { label: 'Speed Word Game', href: '/games' },
            { label: 'Reaction Typing', href: '/games' },
            { label: 'Memory Typing', href: '/games' },
            { label: 'Challenge Mode', href: '/games' },
        ],
    };

    const DropdownMenu = ({ title, items }: { title: string; items: typeof dropdowns.features }) => (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl border border-pastel-purple-light/30 shadow-lg backdrop-blur-sm py-2 z-50"
        >
            {items.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-pastel-purple-light/20 transition-colors"
                    onClick={() => setOpenDropdown(null)}
                >
                    {item.label}
                </Link>
            ))}
        </motion.div>
    );

    const NavDropdown = ({ label, dropdownKey }: { label: string; dropdownKey: keyof typeof dropdowns }) => (
        <div
            className="relative group"
            onMouseEnter={() => setOpenDropdown(dropdownKey)}
            onMouseLeave={() => setOpenDropdown(null)}
        >
            <button className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors flex items-center gap-1 group-hover:text-pastel-purple-dark">
                {label}
                <ChevronDown size={16} className="group-hover:rotate-180 transition" />
            </button>
            <AnimatePresence>
                {openDropdown === dropdownKey && (
                    <DropdownMenu title={label} items={dropdowns[dropdownKey]} />
                )}
            </AnimatePresence>
        </div>
    );

    return (
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-white/20 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 md:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-pastel-purple-dark to-pastel-blue-dark flex items-center justify-center text-white font-bold group-hover:shadow-glow-purple transition-all">
                            ⚡
                        </div>
                        <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-pastel-purple-dark to-pastel-blue-dark bg-clip-text text-transparent hidden sm:block">
                            TypenTest
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-2">
                        <Link
                            href="/"
                            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                        >
                            Home
                        </Link>

                        <NavDropdown label="Features" dropdownKey="features" />
                        <NavDropdown label="Learn" dropdownKey="learn" />
                        <NavDropdown label="Media" dropdownKey="media" />
                        <NavDropdown label="Games" dropdownKey="games" />

                        <Link
                            href="/leaderboard"
                            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                        >
                            Community
                        </Link>

                        <Link
                            href="/dashboard"
                            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                        >
                            Dashboard
                        </Link>

                        <Link
                            href="/faq"
                            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                        >
                            FAQ
                        </Link>

                        <Link
                            href="/about"
                            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                        >
                            About
                        </Link>
                    </nav>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2 md:gap-3">
                        {/* Theme Toggle */}
                        <button
                            onClick={() => setIsDark(!isDark)}
                            className="p-2 rounded-lg hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                        >
                            {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        {/* Auth Buttons */}
                        <div className="hidden sm:flex gap-2">
                            <Link href="/login">
                                <Button variant="outline" size="sm">
                                    Login
                                </Button>
                            </Link>
                            <Link href="/signup">
                                <Button variant="gradient" size="sm">
                                    Sign Up
                                </Button>
                            </Link>
                        </div>

                        {/* Mobile Menu */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="lg:hidden p-2 rounded-lg hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.nav
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden border-t border-white/20 dark:border-white/10 py-4 space-y-2"
                        >
                            <Link
                                href="/"
                                className="block px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                Home
                            </Link>

                            {Object.entries(dropdowns).map(([key, items]) => (
                                <div key={key}>
                                    <details className="px-4 py-2">
                                        <summary className="cursor-pointer text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-pastel-purple-dark capitalize">
                                            {key}
                                        </summary>
                                        <div className="mt-2 space-y-1 pl-4">
                                            {items.map((item) => (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    className="block px-3 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-pastel-purple-dark transition-colors"
                                                    onClick={() => setIsOpen(false)}
                                                >
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    </details>
                                </div>
                            ))}

                            <Link
                                href="/leaderboard"
                                className="block px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                Community
                            </Link>

                            <Link
                                href="/dashboard"
                                className="block px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                Dashboard
                            </Link>

                            <Link
                                href="/faq"
                                className="block px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                FAQ
                            </Link>

                            <Link
                                href="/about"
                                className="block px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-white/10 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                About
                            </Link>

                            <div className="flex gap-2 pt-4 border-t border-white/20 dark:border-white/10 px-4">
                                <Link href="/login" className="flex-1">
                                    <Button variant="outline" size="sm" className="w-full">
                                        Login
                                    </Button>
                                </Link>
                                <Link href="/signup" className="flex-1">
                                    <Button variant="gradient" size="sm" className="w-full">
                                        Sign Up
                                    </Button>
                                </Link>
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
};

export default Header;
