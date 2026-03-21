'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BarChart3, Zap, Trophy, Target, Users, TrendingUp, ArrowRight, Clock, BookOpen, Gamepad2, Star, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

export default function LandingPage() {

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-white dark:from-slate-900 dark:to-slate-800">
      {/* SECTION 1: HERO */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-block px-4 py-2 bg-pastel-purple-light/30 rounded-full text-sm font-semibold text-pastel-purple-dark mb-6"
        >
          ⚡ Master Your Typing Skills
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-6xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-pastel-purple-dark via-pastel-blue-dark to-pink-600 bg-clip-text text-transparent"
        >
          Type Faster. Type Better. Compete Globally.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-10"
        >
          typeNtest is the ultimate typing speed platform. Practice with engaging games, track your progress with advanced analytics, and compete with millions of typists worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link href="/typing-test">
            <Button variant="gradient" size="lg" className="gap-2">
              Start Typing Test <ArrowRight size={20} />
            </Button>
          </Link>
          <Link href="/practice">
            <Button variant="outline" size="lg">
              Practice Lessons
            </Button>
          </Link>
        </motion.div>

        {/* Animated Typing Demo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-pastel-purple-light/10 to-pastel-blue-light/10 rounded-2xl p-8 border border-pastel-purple-light/30 backdrop-blur-sm max-w-2xl mx-auto"
        >
          <div className="font-mono text-sm text-slate-700 dark:text-slate-300 mb-6">
            <span className="text-pastel-purple-dark">$</span> The quick brown fox jumps over the lazy dog
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="ml-1 inline-block w-2 h-5 bg-pastel-purple-dark"
            />
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-pastel-purple-dark">145</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">WPM</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-pastel-blue-dark">98.5%</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-pink-600">8 Seconds</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Time Left</div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* QUICK LINKS: direct navigation cards */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <h3 className="text-2xl font-bold mb-6">Quick Links</h3>
        <div className="grid md:grid-cols-5 gap-4">
          <Link href="/typing-test">
            <Card className="p-4 hover:shadow-glow-purple cursor-pointer">
              <CardTitle>Typing Test</CardTitle>
              <CardDescription className="text-sm">Start a timed typing test</CardDescription>
            </Card>
          </Link>

          <Link href="/practice">
            <Card className="p-4 hover:shadow-glow-purple cursor-pointer">
              <CardTitle>Practice</CardTitle>
              <CardDescription className="text-sm">Practice lessons and drills</CardDescription>
            </Card>
          </Link>

          <Link href="/shortcuts/windows">
            <Card className="p-4 hover:shadow-glow-purple cursor-pointer">
              <CardTitle>Shortcuts</CardTitle>
              <CardDescription className="text-sm">Windows & Mac shortcuts</CardDescription>
            </Card>
          </Link>

          <Link href="/dashboard">
            <Card className="p-4 hover:shadow-glow-purple cursor-pointer">
              <CardTitle>Dashboard</CardTitle>
              <CardDescription className="text-sm">View your analytics</CardDescription>
            </Card>
          </Link>

          <Link href="/profile">
            <Card className="p-4 hover:shadow-glow-purple cursor-pointer">
              <CardTitle>Profile</CardTitle>
              <CardDescription className="text-sm">Manage your account</CardDescription>
            </Card>
          </Link>
        </div>
      </motion.section>

      {/* SECTION 2: WHY TYPING SPEED MATTERS */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-4xl font-bold mb-6">Why Typing Speed Matters</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
              In the modern digital age, typing speed directly impacts your productivity and efficiency. Whether you're a student, developer, writer, or office professional, faster typing saves time and reduces fatigue.
            </p>
            <ul className="space-y-3">
              {[
                'Increase productivity by 25-30%',
                'Reduce repetitive strain injuries',
                'Boost confidence in professional settings',
                'Improve focus and concentration',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                  <CheckCircle className="w-5 h-5 text-pastel-purple-dark flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-2xl p-8 border border-pastel-purple-light/30"
          >
            <div className="text-6xl font-bold text-center mb-4 bg-gradient-to-r from-pastel-purple-dark to-pastel-blue-dark bg-clip-text text-transparent">
              +60 WPM
            </div>
            <p className="text-center text-slate-600 dark:text-slate-300">
              Average improvement from typeNtest users in 3 months
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* SECTION 3: KEYBOARD SHOWCASE */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Master Your Equipment</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">Optimize your keyboard setup and typing technique</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Mechanical Keyboard */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ duration: 0.3 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pastel-purple-dark/20 to-pastel-blue-dark/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 border-2 border-pastel-purple-light/30 backdrop-blur-sm overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-pastel-purple-light/10 rounded-full blur-3xl"></div>
              <img
                src="/images/keyboard-pink.jpg"
                alt="Pink Mechanical Keyboard"
                className="w-full h-64 object-cover rounded-2xl shadow-2xl relative z-10"
              />
              <div className="mt-6 relative z-10">
                <h3 className="text-2xl font-bold text-white mb-2">Premium Mechanical</h3>
                <p className="text-slate-300 mb-4">High-quality mechanical keyboards provide tactile feedback and durability for serious typists.</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-pastel-purple-light/20 text-pastel-purple-dark rounded-full text-sm font-semibold">Low Latency</span>
                  <span className="px-3 py-1 bg-pastel-blue-light/20 text-pastel-blue-dark rounded-full text-sm font-semibold">Responsive</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Compact Keyboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ duration: 0.3 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-pastel-purple-dark/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 border-2 border-amber-200/50 backdrop-blur-sm overflow-hidden">
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl"></div>
              <img
                src="/images/keyboard-brown.jpg"
                alt="Brown Compact Keyboard"
                className="w-full h-64 object-cover rounded-2xl shadow-2xl relative z-10"
              />
              <div className="mt-6 relative z-10">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Minimalist Design</h3>
                <p className="text-slate-700 mb-4">Compact and efficient keyboards maximize desk space while maintaining typing performance.</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-amber-100/80 text-amber-900 rounded-full text-sm font-semibold">Portable</span>
                  <span className="px-3 py-1 bg-orange-100/80 text-orange-900 rounded-full text-sm font-semibold">Efficient</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Additional info cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <Link href="/keyboard-checker">
            <Card className="text-center hover:shadow-glow-purple transition-all cursor-pointer h-full">
              <CardHeader>
                <div className="text-4xl mb-3">⌨️</div>
                <CardTitle>Keyboard Diagnostics</CardTitle>
                <CardDescription>Test your keyboard response time and identify issues</CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/practice">
            <Card className="text-center hover:shadow-glow-purple transition-all cursor-pointer h-full">
              <CardHeader>
                <div className="text-4xl mb-3">🎯</div>
                <CardTitle>Typing Technique</CardTitle>
                <CardDescription>Learn proper finger placement and posture</CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/typing-test">
            <Card className="text-center hover:shadow-glow-purple transition-all cursor-pointer h-full">
              <CardHeader>
                <div className="text-4xl mb-3">⚡</div>
                <CardTitle>Performance Tips</CardTitle>
                <CardDescription>Optimize your setup for maximum speed</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </motion.div>
      </motion.section>

      {/* SECTION 4: PLATFORM BENEFITS */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose typeNtest?</h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            { icon: Zap, title: 'Lightning Fast', desc: 'Real-time feedback as you type', link: '/typing-test' },
            { icon: TrendingUp, title: 'Detailed Analytics', desc: 'Track every aspect of your progress', link: '/dashboard' },
            { icon: Trophy, title: 'Compete Globally', desc: 'Climb the worldwide leaderboard', link: '/leaderboard' },
            { icon: Gamepad2, title: 'Gamified Learning', desc: 'Fun mini-games to improve skills', link: '/games' },
            { icon: Target, title: 'Personalized Goals', desc: 'Custom challenges based on your level', link: '/practice' },
            { icon: BookOpen, title: 'Structured Lessons', desc: 'From beginner to expert typing', link: '/practice' },
          ].map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div key={idx} variants={itemVariants}>
                <Link href={benefit.link}>
                  <Card className="text-center hover:shadow-glow-purple transition-all group h-full cursor-pointer">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pastel-purple-light to-pastel-blue-light flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow-purple">
                        <Icon className="w-6 h-6 text-pastel-purple-dark" />
                      </div>
                      <CardTitle>{benefit.title}</CardTitle>
                      <CardDescription>{benefit.desc}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.section>

      {/* SECTION 5: FEATURE CARDS */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-center mb-12">Premium Features</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Typing Engine',
              desc: 'Advanced algorithm calculates WPM, accuracy, and consistency',
              link: '/features',
            },
            {
              title: 'Leaderbords',
              desc: 'Compete on daily, weekly, monthly, and all-time rankings',
              link: '/leaderboard',
            },
            {
              title: 'Keyboard Checker',
              desc: 'Diagnose hardware issues and latency problems',
              link: '/keyboard-checker',
            },
            {
              title: 'Analytics Dashboard',
              desc: 'Visualize your progress with interactive charts and insights',
              link: '/dashboard',
            },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="group cursor-pointer"
            >
              <Link href={feature.link}>
                <Card className="h-full hover:shadow-glow-purple transition-all">
                  <CardHeader>
                    <CardTitle className="group-hover:text-pastel-purple-dark transition">{feature.title}</CardTitle>
                    <CardDescription>{feature.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="gap-2">
                      Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 6: TYPING STATS VISUALIZATION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-center mb-12">Platform Statistics</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { value: '1M+', label: 'Total Tests' },
            { value: '500K+', label: 'Active Users' },
            { value: '50+', label: 'Countries' },
            { value: '99.9%', label: 'Uptime' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="text-center p-8 bg-gradient-to-br from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-xl border border-pastel-purple-light/30"
            >
              <div className="text-4xl font-bold text-pastel-purple-dark mb-2">{stat.value}</div>
              <p className="text-slate-600 dark:text-slate-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 7: TESTIMONIALS */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-center mb-12">What Our Users Say</h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            {
              name: 'Alex Johnson',
              role: 'Software Developer',
              text: 'typeNtest helped me improve from 65 WPM to 120 WPM in just 2 months. The games are addictive!',
              stars: 5,
            },
            {
              name: 'Sarah Chen',
              role: 'Writer',
              text: 'The analytics dashboard is incredible. I can see exactly where I need to improve.',
              stars: 5,
            },
            {
              name: 'Marcus Williams',
              role: 'Student',
              text: 'Finally found a typing app that\u0027s actually fun. The leaderboard competitions motivate me daily.',
              stars: 5,
            },
          ].map((testimonial, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card className="h-full">
                <CardHeader>
                  <div className="flex gap-1 mb-4">
                    {Array(testimonial.stars)
                      .fill(0)
                      .map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                  </div>
                  <blockquote className="mb-4 text-slate-600 dark:text-slate-300 italic">
                    "{testimonial.text}"
                  </blockquote>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* SECTION 8: HOW IT WORKS */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-center mb-12">How typeNtest Works</h2>
        <div className="space-y-8">
          {[
            {
              step: '1',
              title: 'Sign Up Free',
              desc: 'Create your account in seconds. No credit card required.',
            },
            {
              step: '2',
              title: 'Take Your First Test',
              desc: 'Choose a duration (15s, 30s, 60s, 120s) and start typing.',
            },
            {
              step: '3',
              title: 'Get Instant Feedback',
              desc: 'See your WPM, accuracy, and detailed error analysis immediately.',
            },
            {
              step: '4',
              title: 'Track Progress',
              desc: 'Watch your improvement with charts and statistics over time.',
            },
            {
              step: '5',
              title: 'Compete Globally',
              desc: 'Climb the leaderboard and compete with millions of typists.',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-6 items-start"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-pastel-purple-light to-pastel-blue-light flex items-center justify-center font-bold text-pastel-purple-dark">
                {item.step}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 8: LEARNING RESOURCES */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-center mb-12">Featured Resources</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '📖',
              title: 'Typing Guide',
              desc: 'Complete guide from beginner to professional typing',
              link: '/practice',
            },
            {
              icon: '🎬',
              title: 'Video Tutorials',
              desc: 'Step-by-step video lessons and technique demonstrations',
              link: '/media',
            },
            {
              icon: '📊',
              title: 'Research Articles',
              desc: 'Scientific studies on typing improvement and best practices',
              link: '/media',
            },
          ].map((resource, idx) => (
            <Link key={idx} href={resource.link}>
              <motion.div
                whileHover={{ y: -5 }}
                className="p-8 bg-gradient-to-br from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-xl border border-pastel-purple-light/30 text-center cursor-pointer h-full"
              >
                <div className="text-5xl mb-4">{resource.icon}</div>
                <h3 className="font-bold text-lg mb-2">{resource.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">{resource.desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/media">
            <Button variant="outline" size="lg">
              View All Resources
            </Button>
          </Link>
        </div>
      </motion.section>

      {/* SECTION 9: CALL TO ACTION */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center"
      >
        <div className="bg-gradient-to-r from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-3xl p-12 border border-pastel-purple-light/30 backdrop-blur-sm">
          <h2 className="text-4xl font-bold mb-6">Ready to Master Typing?</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
            Join thousands of typists improving their skills every day with typeNtest
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button variant="gradient" size="lg" className="gap-2">
                Start Free Trial <ArrowRight size={20} />
              </Button>
            </Link>
            <Link href="/typing-test">
              <Button variant="outline" size="lg">
                Try Demo Test
              </Button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* SECTION 10: COMMUNITY */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-center mb-12">Join Our Community</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: Users, title: 'Active Users', value: '500K+' },
            { icon: Trophy, title: 'Competitions', value: 'Daily' },
            { icon: BarChart3, title: 'Avg Improvement', value: '+60 WPM' },
            { icon: Clock, title: 'Time Saved', value: '1000+ Hours' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-pastel-purple-light/30 text-center"
              >
                <Icon className="w-8 h-8 text-pastel-purple-dark mx-auto mb-3" />
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{item.title}</p>
                <p className="text-2xl font-bold text-pastel-purple-dark">{item.value}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
