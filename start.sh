#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}=====================================${NC}"
echo -e "${BLUE}  MERN Todo List Application${NC}"
echo -e "${BLUE}=====================================${NC}\n"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js is not installed. Please install Node.js first.${NC}"
    exit 1
fi

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo -e "${YELLOW}⚠️  pnpm is not installed. Please install pnpm first.${NC}"
    exit 1
fi

# Check if MongoDB is running
echo -e "${BLUE}Checking MongoDB connection...${NC}"
mongosh --eval "db.adminCommand('ping')" &> /dev/null
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ MongoDB is running${NC}\n"
else
    echo -e "${YELLOW}⚠️  MongoDB is not running. Make sure MongoDB is started.${NC}"
    echo -e "${YELLOW}You can start it with: mongod${NC}\n"
fi

echo -e "${BLUE}Starting development servers...${NC}\n"

# Start backend
echo -e "${GREEN}Starting Backend Server (Port 5000)...${NC}"
cd server
pnpm run dev &
BACKEND_PID=$!
sleep 3

# Start frontend
echo -e "${GREEN}Starting Frontend Server (Port 5173)...${NC}"
cd ../client
pnpm run dev &
FRONTEND_PID=$!
sleep 2

echo -e "\n${GREEN}=====================================${NC}"
echo -e "${GREEN}✓ Servers are running!${NC}"
echo -e "${GREEN}=====================================${NC}\n"
echo -e "Frontend:  ${BLUE}http://localhost:5173${NC}"
echo -e "Backend:   ${BLUE}http://localhost:5000${NC}"
echo -e "API Docs:  ${BLUE}http://localhost:5000/api/health${NC}\n"

echo -e "${YELLOW}Press Ctrl+C to stop both servers${NC}\n"

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
