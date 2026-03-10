'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BarChart3, Zap, Trophy, Target, Users, TrendingUp, ArrowRight, Sparkles, Clock, BookOpen, Gamepad2, Star, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
          TypenTest is the ultimate typing speed platform. Practice with engaging games, track your progress with advanced analytics, and compete with millions of typists worldwide.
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
              Average improvement from TypenTest users in 3 months
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* SECTION 3: PLATFORM BENEFITS */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose TypenTest?</h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            { icon: Zap, title: 'Lightning Fast', desc: 'Real-time feedback as you type' },
            { icon: TrendingUp, title: 'Detailed Analytics', desc: 'Track every aspect of your progress' },
            { icon: Trophy, title: 'Compete Globally', desc: 'Climb the worldwide leaderboard' },
            { icon: Gamepad2, title: 'Gamified Learning', desc: 'Fun mini-games to improve skills' },
            { icon: Target, title: 'Personalized Goals', desc: 'Custom challenges based on your level' },
            { icon: BookOpen, title: 'Structured Lessons', desc: 'From beginner to expert typing' },
          ].map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="text-center hover:shadow-glow-purple transition-all group h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pastel-purple-light to-pastel-blue-light flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow-purple">
                      <Icon className="w-6 h-6 text-pastel-purple-dark" />
                    </div>
                    <CardTitle>{benefit.title}</CardTitle>
                    <CardDescription>{benefit.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.section>

      {/* SECTION 4: FEATURE CARDS */}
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

      {/* SECTION 5: TYPING STATS VISUALIZATION */}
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

      {/* SECTION 6: TESTIMONIALS */}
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
              text: 'TypenTest helped me improve from 65 WPM to 120 WPM in just 2 months. The games are addictive!',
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

      {/* SECTION 7: HOW IT WORKS */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-center mb-12">How TypenTest Works</h2>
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
            },
            {
              icon: '🎬',
              title: 'Video Tutorials',
              desc: 'Step-by-step video lessons and technique demonstrations',
            },
            {
              icon: '📊',
              title: 'Research Articles',
              desc: 'Scientific studies on typing improvement and best practices',
            },
          ].map((resource, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="p-8 bg-gradient-to-br from-pastel-purple-light/20 to-pastel-blue-light/20 rounded-xl border border-pastel-purple-light/30 text-center"
            >
              <div className="text-5xl mb-4">{resource.icon}</div>
              <h3 className="font-bold text-lg mb-2">{resource.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">{resource.desc}</p>
            </motion.div>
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
            Join thousands of typists improving their skills every day with TypenTest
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
