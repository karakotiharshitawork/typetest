#!/usr/bin/env bash

# TypenTest - Quick Setup Script
# Copy-paste this entire script into your terminal to fully setup and run the project

echo "🚀 TypenTest Setup Script"
echo "========================="

# Step 1: Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Step 2: Create database (if using PostgreSQL)
echo ""
echo "🗄️  Setting up database..."
echo "Make sure PostgreSQL is running and configured in .env.local"
npm run db:push

# Step 3: Seed database
echo ""
echo "🌱 Seeding database with test data..."
npm run db:seed

# Step 4: Start development server
echo ""
echo "🎉 Starting development server..."
echo ""
echo "Visit: http://localhost:3000"
echo ""
npm run dev
