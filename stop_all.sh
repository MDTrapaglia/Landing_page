#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}================================${NC}"
echo -e "${BLUE}  Stopping All Services${NC}"
echo -e "${BLUE}================================${NC}"
echo ""

# Function to kill process on a specific port
kill_port() {
    local port=$1
    local service=$2
    local pid=$(lsof -ti:$port)

    if [ ! -z "$pid" ]; then
        echo -e "${YELLOW}🔪 Killing $service on port $port (PID: $pid)...${NC}"
        kill -9 $pid 2>/dev/null
        sleep 1

        # Verify it's killed
        local check_pid=$(lsof -ti:$port)
        if [ -z "$check_pid" ]; then
            echo -e "${GREEN}✓ $service stopped successfully${NC}"
        else
            echo -e "${RED}✗ Failed to stop $service${NC}"
            return 1
        fi
    else
        echo -e "${GREEN}✓ No process running on port $port ($service)${NC}"
    fi
}

# Kill frontend (port 3020)
kill_port 3020 "Frontend"

# Kill backend (port 3021)
kill_port 3021 "Backend"

echo ""
echo -e "${GREEN}✓ All services stopped${NC}"
echo -e "${BLUE}================================${NC}"
