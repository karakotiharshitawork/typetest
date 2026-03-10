'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        {
            title: 'Product',
            links: [
                { label: 'Typing Test', href: '/typing-test' },
                { label: 'Practice', href: '/practice' },
                { label: 'Leaderboard', href: '/leaderboard' },
            ]
        },
        {
            title: 'Resources',
            links: [
                { label: 'Shortcuts', href: '/shortcuts' },
                { label: 'Keyboard Checker', href: '/keyboard-checker' },
                { label: 'Dashboard', href: '/dashboard' },
            ]
        },
        {
            title: 'Company',
            links: [
                { label: 'About', href: '#' },
                { label: 'Blog', href: '#' },
                { label: 'Contact', href: '#' },
            ]
        },
    ];

    const socialLinks = [
        { icon: Github, href: '#', label: 'GitHub' },
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
        { icon: Mail, href: '#', label: 'Email' },
    ];

    return (
        <footer className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-t border-white/20 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-pastel-purple-dark to-pastel-blue-dark flex items-center justify-center text-white font-bold">
                                ⚡
                            </div>
                            <span className="text-lg font-bold bg-gradient-to-r from-pastel-purple-dark to-pastel-blue-dark bg-clip-text text-transparent">
                                TypenTest
                            </span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Master your typing skills with real analytics and gamified learning.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        className="p-2 rounded-lg hover:bg-white/40 dark:hover:bg-white/20 transition-colors text-slate-600 dark:text-slate-400"
                                        title={social.label}
                                    >
                                        <Icon size={20} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Links */}
                    {footerLinks.map((section) => (
                        <div key={section.title} className="space-y-3">
                            <h3 className="font-semibold text-slate-900 dark:text-white text-sm">
                                {section.title}
                            </h3>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-slate-600 dark:text-slate-400 hover:text-pastel-purple-dark dark:hover:text-pastel-purple-light transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-t border-white/20 dark:border-white/10 pt-8">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                        <p>
                            © {currentYear} TypenTest. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <Link href="#" className="hover:text-pastel-purple-dark transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="#" className="hover:text-pastel-purple-dark transition-colors">
                                Terms of Service
                            </Link>
                            <Link href="#" className="hover:text-pastel-purple-dark transition-colors">
                                Cookie Policy
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
