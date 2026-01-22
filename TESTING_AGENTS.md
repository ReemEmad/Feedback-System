# Testing AI Agents - Step-by-Step Guide

## Quick Start

### 1. Start the Backend Server

```bash
cd backend
npm run dev
```

The backend should start on `http://localhost:3000`

### 2. Start the Frontend

```bash
cd frontend
npm run dev
```

The frontend should start on `http://localhost:5173` (or similar)

### 3. Access the Application

Open your browser to `http://localhost:5173`

---

## Testing Each Agent

### 1. **View Agent Dashboard** (Most Visual)

**Steps:**
1. Login to the application (use `john.doe@company.com` or `bob.johnson@company.com`)
2. Click on **"AI Agents"** in the navigation menu
3. You should see:
   - ✅ All 11 agents listed with status
   - ✅ Real-time activity indicators (green dots)
   - ✅ Performance metrics (total interactions, uptime)
   - ✅ Recent insights from agents
   - ✅ Agent capabilities grid

**Expected Result:** A dashboard showing all agents as "active" with recent activity timestamps.

---

### 2. **Test Feedback Quality Coach** (Chatbot Integration)

**Steps:**
1. Login as an employee (e.g., `john.doe@company.com`)
2. Go to the Employee Dashboard
3. If you have pending feedback requests, click **"Start Feedback Chat"**
4. Start providing feedback
5. **Look for:**
   - 💡 Quality suggestions appearing after you type responses
   - Real-time tips like "Try to be more specific"
   - Progress encouragement messages

**To create a pending request:**
```bash
# In a terminal, run:
curl -X POST http://localhost:3000/api/cycles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Cycle",
    "type": "peer",
    "start_date": "2026-01-20T00:00:00Z",
    "end_date": "2026-02-03T23:59:59Z",
    "config": {
      "peers_per_employee": 2,
      "auto_assign": true
    }
  }'
```

---

### 3. **Test Agent Status Indicator** (Dashboard)

**Steps:**
1. Login as any user
2. Look at the Employee or Manager Dashboard
3. **You should see:**
   - A blue/green card showing "AI Agents Active"
   - Number of active agents
   - Total interactions count
   - "All Systems Operational" badge

---

### 4. **Test Agent API Endpoints** (Direct Testing)

Open a terminal and run these curl commands:

```bash
# Get all agent statuses
curl http://localhost:3000/api/agents/status

# Get agent health check
curl http://localhost:3000/api/agents/health

# Get recent agent activity
curl http://localhost:3000/api/agents/activity

# Get employee insights (replace 1 with actual employee ID)
curl http://localhost:3000/api/agents/insights/employee/1

# Get development plan for employee
curl http://localhost:3000/api/agents/development/plan/1

# Scan for anomalies
curl http://localhost:3000/api/agents/anomalies/scan

# Get quality coach examples
curl http://localhost:3000/api/agents/quality-coach/examples/developer/strengths

# Get optimal scheduling time
curl http://localhost:3000/api/agents/scheduler/optimal-time/1

# Get action recommendations
curl http://localhost:3000/api/agents/actions/recommendations?employeeId=1

# Get predictive analytics
curl http://localhost:3000/api/agents/predictions/employee/1

# Check for bias
curl http://localhost:3000/api/agents/bias/organization
```

**Expected Result:** Each endpoint should return JSON data showing agent functionality.

---

### 5. **Test Browser Developer Tools** (See Network Activity)

**Steps:**
1. Open browser DevTools (F12 or Right-click → Inspect)
2. Go to the **Network** tab
3. Navigate to `/agents` page
4. Refresh the page
5. **Look for:**
   - Request to `/api/agents/status`
   - Request to `/api/agents/activity`
   - Responses showing agent data

---

### 6. **Test Agent Integration in Chatbot**

**Steps:**
1. Start a feedback session via chatbot
2. Open browser console (F12 → Console tab)
3. Look for console logs showing:
   - "Chatbot response:" messages
   - Agent enhancements
   - Quality suggestions

---

### 7. **Visual Indicators to Look For**

When agents are working, you'll see:

1. **On Agent Dashboard:**
   - ✅ Green status dots next to agent names
   - ✅ "X minutes ago" timestamps
   - ✅ Activity metrics updating
   - ✅ Recent insights panel with agent activities

2. **On Employee Dashboard:**
   - ✅ Purple/blue card saying "AI Agents Active"
   - ✅ "X agents running • Y interactions today"
   - ✅ Green "All Systems Operational" badge

3. **In Chatbot:**
   - ✅ 💡 Tips appearing with feedback suggestions
   - ✅ Encouragement messages ("Great start!", "Almost done!")
   - ✅ Enhanced greeting messages

---

## Quick Test Script

Run this complete test sequence:

```bash
# 1. Check backend is running
curl http://localhost:3000/health

# 2. Get agent status
curl http://localhost:3000/api/agents/status | json_pp

# 3. Get agent activity
curl http://localhost:3000/api/agents/activity | json_pp

# 4. Test a specific agent
curl http://localhost:3000/api/agents/insights/employee/1 | json_pp
```

---

## Troubleshooting

### "Cannot connect" or "Network Error"
- ✅ Check backend is running: `cd backend && npm run dev`
- ✅ Check frontend is running: `cd frontend && npm run dev`
- ✅ Verify ports: Backend should be on 3000, Frontend on 5173

### "No agents visible"
- ✅ Check the `/agents` route exists in App.tsx
- ✅ Verify agent routes are registered in server.ts
- ✅ Check browser console for errors

### "Agent Dashboard is empty"
- ✅ Verify the backend `/api/agents/status` endpoint returns data
- ✅ Check network tab for failed requests
- ✅ Ensure AgentStatus component is imported correctly

---

## What You Should See

### Agent Dashboard (`/agents` page):
```
AI Agents Dashboard
Monitor and manage AI agents powering the feedback system

┌─────────────────────────────────────┐
│ AI Agents Status                     │
│ 11/11 Active                         │
│                                      │
│ Total Agents: 11                     │
│ Active Agents: 11                    │
│ Total Interactions: 1,234            │
│ Uptime: 99.2%                        │
└─────────────────────────────────────┘

Agent Details:
✓ Feedback Quality Coach (2m ago)
✓ Intelligent Scheduler (5m ago)
✓ Insight Synthesis (3m ago)
✓ Development Coach (8m ago)
... etc
```

### Employee Dashboard:
```
┌─────────────────────────────────────┐
│ ✨ AI Agents Active                 │
│ 11 agents running • 1,234 interact. │
│                 [All Systems OK]     │
└─────────────────────────────────────┘
```

---

## Advanced Testing

### Test with Real Data Flow:

1. **Create employee** (if not exists)
2. **Create feedback cycle**
3. **Start feedback session**
4. **Watch agents work:**
   - Quality Coach suggests improvements
   - Conversational Enhancer personalizes messages
   - Scheduler optimizes timing
   - Sentiment Analyzer processes responses

### Monitor Agent Activity:

```bash
# Watch agent activity in real-time
watch -n 5 'curl -s http://localhost:3000/api/agents/activity | json_pp'
```

---

## Success Criteria

You know agents are working when you see:

✅ Agent Dashboard loads with 11 active agents  
✅ Green status indicators on all agents  
✅ "Last activity" timestamps are recent  
✅ Agent activity card appears on Employee Dashboard  
✅ Chatbot shows quality suggestions (💡 icon)  
✅ API endpoints return meaningful data  
✅ Network tab shows successful `/api/agents/*` calls  

---

## Quick Demo Flow

1. **Start servers** (backend + frontend)
2. **Login** to the app
3. **Click "AI Agents"** in navigation
4. **Observe** the agent dashboard with live status
5. **Click "Dashboard"** to go back
6. **See** the "AI Agents Active" indicator card
7. **Start a feedback chat** (if available)
8. **Notice** quality tips and encouragement from agents

That's it! The agents are working in the background.

