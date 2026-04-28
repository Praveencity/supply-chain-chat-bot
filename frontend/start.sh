#!/bin/bash
# Start Frontend Service - Linux/Mac
# Run this in a terminal to start just the frontend

cd "$(dirname "$0")"

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

echo ""
echo "============================================================"
echo "   Frontend Service Starting (React)"
echo "============================================================"
echo ""
echo "Application will be available at: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop the server"
echo "============================================================"
echo ""

# Start the dev server
npm run dev
