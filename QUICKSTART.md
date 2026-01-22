# Quick Start Guide

Get the Feedback System up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation Steps

### 1. Install Dependencies

```bash
# From the root directory
npm run install:all
```

This will install dependencies for both backend and frontend.

### 2. Configure Environment

```bash
cd backend
cp .env.example .env
```

**Minimal configuration for demo (edit backend/.env):**
```env
PORT=3000
NODE_ENV=development
DB_TYPE=sqlite
DB_PATH=./feedback.db
JWT_SECRET=demo_secret_change_in_production
```

**Optional enhancements:**
- Add `OPENAI_API_KEY` for AI-powered sentiment analysis
- Add Azure AD credentials for Teams integration
- Add email SMTP settings for email notifications

### 3. Initialize Database

```bash
cd backend
npm run db:migrate
```

### 4. Seed Sample Data

Start the backend server:
```bash
npm run dev
```

In another terminal, seed the database:
```bash
# Seed employees
curl -X POST http://localhost:3000/api/employees/seed

# Generate collaboration data
curl -X POST http://localhost:3000/api/admin/init-demo
```

### 5. Start the Application

From the root directory:
```bash
npm run dev
```

This starts:
- **Backend**: http://localhost:3000
- **Frontend**: http://localhost:3001

## Login

Open http://localhost:3001 in your browser.

**Demo Accounts:**
- Employee: `john.doe@company.com`
- Manager: `bob.johnson@company.com`

(No password required for demo - just enter the email)

## Create Your First Feedback Cycle

### Option 1: Using the API

```bash
curl -X POST http://localhost:3000/api/cycles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Q1 2024 Peer Feedback",
    "type": "peer",
    "start_date": "2024-01-01T00:00:00Z",
    "end_date": "2024-01-14T23:59:59Z",
    "config": {
      "peers_per_employee": 2,
      "auto_assign": true
    }
  }'
```

### Option 2: Using the UI (Coming Soon)

A cycle creation UI will be added to the manager dashboard.

## What's Next?

1. **Explore the Employee Dashboard:**
   - View pending feedback requests
   - See feedback received
   - Check personal analytics

2. **Provide Feedback:**
   - Click on a pending request
   - Fill out the structured form
   - Submit and see AI analysis

3. **Manager View (login as bob.johnson@company.com):**
   - View team analytics
   - See sentiment distribution
   - Identify employees needing attention
   - Assign action items

4. **Try Different Features:**
   - Create a pulse survey
   - Assign action items
   - Export feedback data
   - View notifications

## Common Tasks

### Create a 360-Degree Feedback Cycle

```bash
curl -X POST http://localhost:3000/api/cycles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Annual 360 Review",
    "type": "360",
    "start_date": "2024-01-01T00:00:00Z",
    "end_date": "2024-01-21T23:59:59Z",
    "config": {
      "peers_per_employee": 3,
      "include_manager": true,
      "include_reports": true,
      "auto_assign": true
    }
  }'
```

### Create a Pulse Survey

```bash
curl -X POST http://localhost:3000/api/pulse \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Weekly Check-in",
    "question": "How satisfied are you with your work this week?",
    "scale_min": 1,
    "scale_max": 5
  }'
```

### View Analytics

```bash
# Overall stats
curl http://localhost:3000/api/analytics/overall

# Team analytics (for manager ID 3)
curl http://localhost:3000/api/analytics/team/3

# Employee analytics (for employee ID 1)
curl http://localhost:3000/api/analytics/employee/1
```

## Troubleshooting

### Backend won't start
- Check if port 3000 is already in use
- Verify database migrations ran successfully
- Check backend/.env file exists

### Frontend won't start
- Check if port 3001 is already in use
- Verify backend is running on port 3000
- Clear npm cache: `npm cache clean --force`

### No sample data
- Run the seed commands again
- Check backend logs for errors
- Verify database file was created

### Can't login
- Ensure employees are seeded
- Check browser console for errors
- Verify backend API is accessible

## Production Deployment

For production deployment, see:
- [README.md](README.md) - Full documentation
- [TEAMS_SETUP.md](TEAMS_SETUP.md) - Teams integration guide

Key production steps:
1. Switch to PostgreSQL database
2. Set strong JWT_SECRET
3. Configure Azure AD for Teams
4. Enable HTTPS
5. Set up monitoring and backups

## Getting Help

- Check [README.md](README.md) for full documentation
- Review API endpoints in the README
- Check backend logs: `cd backend && npm run dev`
- Check browser console for frontend errors

## Next Steps

1. **Customize for your organization:**
   - Add real employees
   - Configure Teams integration
   - Set up email notifications
   - Customize feedback forms

2. **Integrate with Teams:**
   - Follow [TEAMS_SETUP.md](TEAMS_SETUP.md)
   - Configure Azure AD
   - Enable adaptive cards

3. **Scale up:**
   - Deploy to production
   - Set up database backups
   - Configure monitoring
   - Train your team

Enjoy using the Feedback System! 🚀

