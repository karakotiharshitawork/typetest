#!/bin/bash
cd "$(dirname "$0")"
echo "Step 1: Syncing database..."
npm run db:push
echo "Step 2: Seeding database..."  
npm run db:seed
echo "Step 3: Starting server..."
npm run dev
