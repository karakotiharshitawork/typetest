"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { LogOut, LineChart, Trophy, User } from "lucide-react";
import { LineChart as Chart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [recentTests, setRecentTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      window.location.href = "/login";
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    fetchUserStats(token);
  }, []);

  const fetchUserStats = async (token: string) => {
    try {
      const response = await fetch("/api/users/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (response.ok) {
        setStats(data.stats);
        setRecentTests(data.recentTests || []);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto max-w-6xl"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome, {user?.displayName || user?.username}!
            </h1>
            <p className="text-gray-400">Track your typing progress and compete globally</p>
          </div>
          <div className="flex gap-4">
            <Link href="/test">
              <Button>Start Test</Button>
            </Link>
            <Button variant="ghost" onClick={handleLogout} className="gap-2">
              <LogOut size={18} />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card variant="elevated" className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/30">
            <div className="text-sm text-gray-400 mb-2">Best WPM</div>
            <div className="text-3xl font-bold text-blue-400">
              {Math.round(stats?.bestWpm || 0)}
            </div>
          </Card>
          <Card variant="elevated" className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/30">
            <div className="text-sm text-gray-400 mb-2">Average WPM</div>
            <div className="text-3xl font-bold text-green-400">
              {Math.round(stats?.averageWpm || 0)}
            </div>
          </Card>
          <Card variant="elevated" className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/30">
            <div className="text-sm text-gray-400 mb-2">Tests Completed</div>
            <div className="text-3xl font-bold text-purple-400">
              {stats?.totalTests || 0}
            </div>
          </Card>
          <Card variant="elevated" className="bg-gradient-to-br from-pink-500/10 to-pink-600/10 border-pink-500/30">
            <div className="text-sm text-gray-400 mb-2">Average Accuracy</div>
            <div className="text-3xl font-bold text-pink-400">
              {Math.round(stats?.averageAccuracy || 0)}%
            </div>
          </Card>
        </div>

        {/* Chart */}
        <Card variant="elevated" className="bg-slate-800 border-slate-700 mb-8 p-6">
          <h2 className="text-xl font-bold text-white mb-6">Performance Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <Chart data={recentTests}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="createdAt" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              <Legend />
              <Line type="monotone" dataKey="wpm" stroke="#3b82f6" name="WPM" />
              <Line type="monotone" dataKey="accuracy" stroke="#10b981" name="Accuracy %" />
            </Chart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Tests Table */}
        <Card variant="elevated" className="bg-slate-800 border-slate-700">
          <h2 className="text-xl font-bold text-white mb-6">Recent Tests</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-gray-400">Date</th>
                  <th className="text-left py-3 px-4 text-gray-400">WPM</th>
                  <th className="text-left py-3 px-4 text-gray-400">Accuracy</th>
                  <th className="text-left py-3 px-4 text-gray-400">Duration</th>
                  <th className="text-left py-3 px-4 text-gray-400">Characters</th>
                </tr>
              </thead>
              <tbody>
                {recentTests.length > 0 ? (
                  recentTests.map((test, i) => (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-slate-700/50 hover:bg-slate-700/30 transition"
                    >
                      <td className="py-3 px-4 text-gray-300">
                        {new Date(test.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-blue-400 font-semibold">
                        {Math.round(test.wpm)}
                      </td>
                      <td className="py-3 px-4 text-green-400">
                        {Math.round(test.accuracy)}%
                      </td>
                      <td className="py-3 px-4 text-gray-300">{test.duration}s</td>
                      <td className="py-3 px-4 text-gray-300">{test.totalKeystrokes}</td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 px-4 text-center text-gray-400">
                      No tests yet. Start typing to see your progress!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <Link href="/leaderboard">
            <Card variant="elevated" className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/30 hover:border-purple-500/60 transition cursor-pointer">
              <Trophy className="w-8 h-8 text-purple-400 mb-2" />
              <h3 className="font-semibold text-white">Leaderboard</h3>
              <p className="text-sm text-gray-400 mt-1">See global rankings</p>
            </Card>
          </Link>
          <Link href="/practice">
            <Card variant="elevated" className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/30 hover:border-green-500/60 transition cursor-pointer">
              <LineChart className="w-8 h-8 text-green-400 mb-2" />
              <h3 className="font-semibold text-white">Practice</h3>
              <p className="text-sm text-gray-400 mt-1">Improve your skills</p>
            </Card>
          </Link>
          <Link href="/profile">
            <Card variant="elevated" className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/30 hover:border-blue-500/60 transition cursor-pointer">
              <User className="w-8 h-8 text-blue-400 mb-2" />
              <h3 className="font-semibold text-white">Profile</h3>
              <p className="text-sm text-gray-400 mt-1">Your statistics</p>
            </Card>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
