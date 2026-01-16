#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
FRONTEND_LOCK="$SCRIPT_DIR/.next/dev/lock"
FRONTEND_PORT=3020
BACKEND_PORT=3021
FRONTEND_HOST="127.0.0.1"
BACKEND_HOST="127.0.0.1"
FRONTEND_LOG="/tmp/frontend.log"
BACKEND_LOG="/tmp/backend.log"
INITIAL_LOG_LINES=20

echo -e "${BLUE}================================${NC}"
echo -e "${BLUE}  Portfolio Start Script${NC}"
echo -e "${BLUE}================================${NC}"
echo ""

# Kill any stray Next.js dev instances and stale lock files
reset_next_dev() {
    echo -e "${BLUE}[1/6] Resetting Next.js dev state...${NC}"

    if pkill -f "next dev" 2>/dev/null; then
        echo -e "${YELLOW}⚠ Existing 'next dev' processes terminated${NC}"
    else
        echo -e "${GREEN}✓ No running 'next dev' processes found${NC}"
    fi

    if [ -e "$FRONTEND_LOCK" ]; then
        echo -e "${YELLOW}⚠ Removing stale lock file: $FRONTEND_LOCK${NC}"
        rm -f "$FRONTEND_LOCK"
        echo -e "${GREEN}✓ Lock file cleared${NC}"
    else
        echo -e "${GREEN}✓ No stale lock file present${NC}"
    fi
    echo ""
}

# Show initial portion of a log without blocking
peek_log() {
    local name=$1
    local logfile=$2

    echo -e "${BLUE}--- ${name} initial output (last ${INITIAL_LOG_LINES} lines) ---${NC}"
    if [ -f "$logfile" ]; then
        tail -n "$INITIAL_LOG_LINES" "$logfile"
    else
        echo -e "${YELLOW}Log file not found yet at $logfile${NC}"
    fi
    echo ""
}

# Function to kill process on a specific port
kill_port() {
    local port=$1
    local pid=$(lsof -ti:$port)

    if [ ! -z "$pid" ]; then
        echo -e "${YELLOW}⚠ Port $port is in use by PID $pid${NC}"
        echo -e "${RED}🔪 Killing process on port $port...${NC}"
        kill -9 $pid 2>/dev/null
        sleep 1

        # Verify it's killed
        local check_pid=$(lsof -ti:$port)
        if [ -z "$check_pid" ]; then
            echo -e "${GREEN}✓ Process on port $port killed successfully${NC}"
        else
            echo -e "${RED}✗ Failed to kill process on port $port${NC}"
            return 1
        fi
    else
        echo -e "${GREEN}✓ Port $port is available${NC}"
    fi
    echo ""
}

# Kill processes on configured ports
reset_next_dev

echo -e "${BLUE}[2/6] Checking and cleaning ports...${NC}"
kill_port $FRONTEND_PORT
kill_port $BACKEND_PORT

# Start Frontend
echo -e "${BLUE}[3/6] Starting Frontend (Port $FRONTEND_PORT)...${NC}"
cd "$SCRIPT_DIR"
echo -e "${GREEN}📂 Directory: $(pwd)${NC}"

if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠ node_modules not found. Installing dependencies...${NC}"
    npm install
fi

echo -e "${GREEN}🚀 Launching Frontend...${NC}"
PORT=$FRONTEND_PORT HOSTNAME=$FRONTEND_HOST npm run dev > "$FRONTEND_LOG" 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend started with PID $FRONTEND_PID${NC}"
echo ""

# Wait a bit for frontend to start
sleep 3

# Start Backend (adjust path as needed)
echo -e "${BLUE}[4/6] Starting Backend (Port $BACKEND_PORT)...${NC}"

# TODO: Update this path to your backend directory
BACKEND_DIR="/home/mtrapaglia/projects/backend"

if [ -d "$BACKEND_DIR" ]; then
    cd $BACKEND_DIR
    echo -e "${GREEN}📂 Directory: $(pwd)${NC}"

    if [ ! -d "node_modules" ]; then
        echo -e "${YELLOW}⚠ node_modules not found. Installing dependencies...${NC}"
        npm install
    fi

    echo -e "${GREEN}🚀 Launching Backend...${NC}"
    PORT=$BACKEND_PORT HOST=$BACKEND_HOST HOSTNAME=$BACKEND_HOST npm run dev > "$BACKEND_LOG" 2>&1 &
    BACKEND_PID=$!
    echo -e "${GREEN}✓ Backend started with PID $BACKEND_PID${NC}"
else
    echo -e "${YELLOW}⚠ Backend directory not found at: $BACKEND_DIR${NC}"
    echo -e "${YELLOW}  If you have a backend, update BACKEND_DIR in this script${NC}"
fi
echo ""

# Give logs a moment to flush, then show a quick peek
sleep 2
echo -e "${BLUE}[5/6] Initial logs${NC}"
peek_log "Frontend" "$FRONTEND_LOG"
if [ ! -z "$BACKEND_PID" ]; then
    peek_log "Backend" "$BACKEND_LOG"
fi

# Summary
echo -e "${BLUE}[6/6] Summary${NC}"
echo -e "${BLUE}================================${NC}"
echo -e "${GREEN}✓ Frontend: http://${FRONTEND_HOST}:${FRONTEND_PORT}${NC}"
echo -e "  PID: $FRONTEND_PID"
echo -e "  Logs: $FRONTEND_LOG"
echo ""

if [ ! -z "$BACKEND_PID" ]; then
    echo -e "${GREEN}✓ Backend: http://${BACKEND_HOST}:${BACKEND_PORT}${NC}"
    echo -e "  PID: $BACKEND_PID"
    echo -e "  Logs: $BACKEND_LOG"
    echo ""
fi

echo -e "${BLUE}================================${NC}"
echo -e "${YELLOW}📝 Commands:${NC}"
echo -e "  Stop all: ./stop_all.sh"
echo -e "  View frontend logs: tail -f $FRONTEND_LOG"
echo -e "  View backend logs: tail -f $BACKEND_LOG"
echo -e "${BLUE}================================${NC}"
echo ""
