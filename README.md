# Employee Feedback System

A comprehensive feedback management system that integrates with Microsoft Teams to automate peer ranking, facilitate constructive feedback, and provide actionable insights for employees and managers.

## Features

### Core Capabilities
- ✅ **Automated Peer Ranking**: Data-driven peer selection based on collaboration metrics
- ✅ **Structured Feedback Forms**: Guided prompts ensure constructive, actionable feedback
- ✅ **Multiple Feedback Types**: Peer-to-peer, 360-degree, pulse surveys, and custom surveys
- ✅ **AI-Powered Analysis**: Sentiment analysis and theme extraction
- ✅ **Automated Reminders**: Smart notification system with escalation
- ✅ **Manager Analytics**: Team insights, trends, and performance tracking
- ✅ **Action Tracking**: Follow-up tasks and development plans
- ✅ **Microsoft Teams Integration**: Adaptive cards, notifications, and collaboration data

### User Roles
- **Employees**: Receive requests, provide feedback, view personal insights
- **Managers**: Team analytics, identify issues, assign actions, track progress

## Technology Stack

### Backend
- Node.js + TypeScript + Express
- SQLite (development) / PostgreSQL (production)
- Microsoft Graph SDK
- OpenAI API (sentiment analysis)
- JWT authentication

### Frontend
- React + TypeScript
- Fluent UI (Microsoft design system)
- Chart.js for visualizations
- Vite build tool

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- (Optional) PostgreSQL for production
- (Optional) OpenAI API key for sentiment analysis
- (Optional) Azure AD app registration for Teams integration

### Installation

1. **Clone and install dependencies:**
```bash
cd "Feedback System"
npm run install:all
```

2. **Configure environment variables:**
```bash
cd backend
cp .env.example .env
# Edit .env with your configuration
```

3. **Initialize database:**
```bash
cd backend
npm run db:migrate
```

4. **Seed sample data:**
```bash
# Start the backend server first
npm run dev:backend

# In another terminal, seed employees
curl -X POST http://localhost:3000/api/employees/seed

# Initialize demo collaboration data
curl -X POST http://localhost:3000/api/admin/init-demo
```

5. **Start the application:**
```bash
# From root directory
npm run dev
```

This will start:
- Backend API: http://localhost:3000
- Frontend: http://localhost:3001

### Demo Accounts

After seeding, you can login with:
- **Employee**: `john.doe@company.com`
- **Manager**: `bob.johnson@company.com`

## Usage Guide

### For Employees

1. **Dashboard**: View pending feedback requests and received feedback
2. **Provide Feedback**: Complete structured feedback forms with guided prompts
3. **My Feedback**: Review all feedback received with ratings and insights

### For Managers

1. **Team Dashboard**: View team analytics, sentiment distribution, and performance
2. **Team Members**: Individual team member statistics and trends
3. **Needs Attention**: Identify employees requiring support or intervention
4. **Actions**: Assign and track follow-up actions

### Creating a Feedback Cycle

```bash
curl -X POST http://localhost:3000/api/cycles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Q1 2024 Feedback Cycle",
    "type": "peer",
    "start_date": "2024-01-01T00:00:00Z",
    "end_date": "2024-01-14T23:59:59Z",
    "config": {
      "peers_per_employee": 2,
      "auto_assign": true
    }
  }'
```

## Microsoft Teams Integration

### Setup Guide

1. **Register App in Azure AD:**
   - Go to Azure Portal → Azure Active Directory → App registrations
   - Create new registration: "Feedback System"
   - Note: Application (client) ID, Directory (tenant) ID
   - Create client secret, save the value

2. **Configure API Permissions:**
   - Microsoft Graph API permissions:
     - `User.Read.All` (Read all users' full profiles)
     - `Calendars.Read` (Read calendars)
     - `Chat.Read` (Read user chat messages)
     - `Files.Read.All` (Read files)
   - Grant admin consent

3. **Update Environment Variables:**
```env
AZURE_TENANT_ID=your_tenant_id
AZURE_CLIENT_ID=your_client_id
AZURE_CLIENT_SECRET=your_client_secret
```

4. **Create Teams App:**
   - Use Teams Developer Portal
   - Upload manifest from `teams-app/manifest.json`
   - Configure bot and tabs

### Adaptive Cards

The system sends rich notifications via Teams:
- Feedback request cards with action buttons
- Feedback received notifications with ratings
- Reminder cards with urgency indicators
- Weekly digest summaries

## API Documentation

### Authentication
```
POST /api/auth/login
GET  /api/auth/me
```

### Feedback
```
GET  /api/feedback/requests/pending?employeeId={id}
GET  /api/feedback/requests/sent?requesterId={id}
POST /api/feedback/responses
GET  /api/feedback/responses/received?employeeId={id}
```

### Cycles
```
POST /api/cycles
GET  /api/cycles/active
GET  /api/cycles/:id
GET  /api/cycles/:id/stats
```

### Analytics
```
GET /api/analytics/overall
GET /api/analytics/trends?startDate={date}&endDate={date}
GET /api/analytics/departments
GET /api/analytics/team/:managerId
GET /api/analytics/employee/:employeeId
GET /api/analytics/completion-rates
GET /api/analytics/top-performers
GET /api/analytics/needs-attention
GET /api/analytics/export
```

### Employees
```
GET  /api/employees
GET  /api/employees/:id
GET  /api/employees/:id/rankings
GET  /api/employees/:id/collaborations
POST /api/employees/seed
```

### Pulse Surveys
```
POST /api/pulse
GET  /api/pulse
GET  /api/pulse/:id
POST /api/pulse/responses
GET  /api/pulse/:id/results
```

### Actions
```
POST /api/actions
GET  /api/actions/employee/:employeeId
GET  /api/actions/assigned-by/:managerId
PUT  /api/actions/:id/status
```

## Architecture

### Database Schema

**Core Tables:**
- `employees`: User profiles and organizational hierarchy
- `collaborations`: Interaction metrics from Teams
- `peer_rankings`: Calculated collaboration scores
- `feedback_cycles`: Cycle configuration
- `feedback_requests`: Assigned feedback tasks
- `feedback_responses`: Structured feedback data
- `feedback_analysis`: AI-generated insights
- `actions`: Follow-up tasks
- `notifications`: Notification history

### Services

- **collaboration-tracker**: Collect and process Teams interaction data
- **peer-ranker**: Calculate collaboration scores and rank peers
- **feedback-assigner**: Auto-assign feedback requests
- **structured-prompts**: Generate and validate feedback forms
- **sentiment-analyzer**: AI-powered sentiment analysis
- **notification-service**: Send notifications across channels
- **analytics-service**: Generate insights and reports
- **reminder-system**: Automated reminders and escalations

## Configuration

### Environment Variables

```env
# Server
PORT=3000
NODE_ENV=development

# Database
DB_TYPE=sqlite
DB_PATH=./feedback.db

# JWT
JWT_SECRET=your_secret_key

# Azure AD / Teams
AZURE_TENANT_ID=your_tenant_id
AZURE_CLIENT_ID=your_client_id
AZURE_CLIENT_SECRET=your_client_secret

# OpenAI (optional)
OPENAI_API_KEY=your_openai_key

# Email (optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email
EMAIL_PASS=your_password
```

## Deployment

### Production Checklist

1. **Database**: Migrate to PostgreSQL
2. **Environment**: Set `NODE_ENV=production`
3. **Security**: Use strong JWT secret, enable HTTPS
4. **Azure**: Configure production Azure AD app
5. **Monitoring**: Set up logging and error tracking
6. **Backup**: Configure database backups
7. **Scaling**: Use load balancer for multiple instances

### Docker Deployment

```dockerfile
# Dockerfile example
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Development

### Project Structure

```
feedback-system/
├── backend/
│   ├── src/
│   │   ├── config/         # Database and configuration
│   │   ├── integrations/   # Teams, Graph API
│   │   ├── services/       # Business logic
│   │   ├── routes/         # API endpoints
│   │   ├── models/         # TypeScript interfaces
│   │   └── server.ts       # Main server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context
│   │   ├── services/       # API client
│   │   └── App.tsx
│   └── package.json
└── README.md
```

### Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## Troubleshooting

### Common Issues

**Database connection fails:**
- Check DB_PATH or PostgreSQL credentials
- Ensure migrations have run: `npm run db:migrate`

**Teams integration not working:**
- Verify Azure AD app permissions
- Check tenant ID and client credentials
- Ensure admin consent is granted

**Sentiment analysis errors:**
- Check OpenAI API key is valid
- System falls back to keyword-based analysis if API unavailable

**Frontend can't connect to backend:**
- Verify backend is running on port 3000
- Check CORS configuration
- Ensure proxy is configured in vite.config.ts

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Create an issue on GitHub
- Email: support@feedbacksystem.com
- Documentation: https://docs.feedbacksystem.com

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Slack integration
- [ ] ClickUp integration
- [ ] Advanced analytics with ML predictions
- [ ] Multi-language support
- [ ] Custom branding options
- [ ] API webhooks for external integrations

