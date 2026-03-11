"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card"
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Link from "next/link";
import { ArrowLeft, Edit2, Save } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [stats, setStats] = useState<any>(null);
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
    setDisplayName(parsedUser.displayName || "");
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
        setBio(data.user.bio || "");
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch("/api/users/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          displayName,
          bio,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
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
        className="container mx-auto max-w-2xl"
      >
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard">
            <Button variant="ghost" className="gap-2 mb-4">
              <ArrowLeft size={18} />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-white">Profile</h1>
          <p className="text-gray-400">Manage your profile and settings</p>
        </div>

        {/* Profile Card */}
        <Card variant="elevated" className="bg-slate-800 border-slate-700 mb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white">
                {user?.displayName || user?.username}
              </h2>
              <p className="text-gray-400">@{user?.username}</p>
              <p className="text-sm text-gray-500 mt-2">{user?.email}</p>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="p-2 hover:bg-slate-700 rounded-lg transition text-gray-400 hover:text-white"
            >
              {isEditing ? <Save size={20} /> : <Edit2 size={20} />}
            </button>
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <Input
                label="Display Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Bio
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  maxLength={500}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg p-3 text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Tell us about yourself..."
                />
                <p className="text-xs text-gray-400 mt-1">
                  {bio.length}/500 characters
                </p>
              </div>
              <div className="flex gap-4">
                <Button onClick={handleSaveProfile}>Save Changes</Button>
                <Button variant="secondary" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div>
              {bio && <p className="text-gray-300 mb-4">{bio}</p>}
              <p className="text-sm text-gray-500">
                Joined {new Date(user?.createdAt).toLocaleDateString()}
              </p>
            </div>
          )}
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card variant="elevated" className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/30">
            <div className="text-sm text-gray-400 mb-2">Best WPM</div>
            <div className="text-2xl font-bold text-blue-400">
              {Math.round(stats?.bestWpm || 0)}
            </div>
          </Card>
          <Card variant="elevated" className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/30">
            <div className="text-sm text-gray-400 mb-2">Average WPM</div>
            <div className="text-2xl font-bold text-green-400">
              {Math.round(stats?.averageWpm || 0)}
            </div>
          </Card>
          <Card variant="elevated" className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/30">
            <div className="text-sm text-gray-400 mb-2">Tests</div>
            <div className="text-2xl font-bold text-purple-400">
              {stats?.totalTests || 0}
            </div>
          </Card>
          <Card variant="elevated" className="bg-gradient-to-br from-pink-500/10 to-pink-600/10 border-pink-500/30">
            <div className="text-sm text-gray-400 mb-2">Accuracy</div>
            <div className="text-2xl font-bold text-pink-400">
              {Math.round(stats?.averageAccuracy || 0)}%
            </div>
          </Card>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/test">
            <Button className="w-full">Take a Test</Button>
          </Link>
          <Link href="/leaderboard">
            <Button variant="outline" className="w-full">
              View Leaderboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
