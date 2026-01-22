# Employee Feedback System - Comprehensive Documentation

## Table of Contents

1. [Introduction & Overview](#introduction--overview)
2. [System Architecture](#system-architecture)
3. [AI Agents System](#ai-agents-system)
4. [Integration Guide](#integration-guide)
5. [Core Features](#core-features)
6. [API Reference](#api-reference)
7. [Database Schema](#database-schema)
8. [Installation & Deployment](#installation--deployment)
9. [Configuration](#configuration)
10. [Usage Guide](#usage-guide)
11. [Troubleshooting](#troubleshooting)

---

## Introduction & Overview

### What is the Employee Feedback System?

The Employee Feedback System is a comprehensive, AI-powered platform designed to transform how organizations collect, analyze, and act on employee feedback. Built with modern technologies and powered by 12 intelligent AI agents, the system automates peer selection, ensures high-quality feedback, and provides actionable insights for continuous improvement.

### Key Value Propositions

- **Automated Peer Ranking**: Data-driven peer selection based on real collaboration metrics from Microsoft Teams
- **AI-Powered Quality**: 12 specialized AI agents ensure feedback quality, detect biases, and provide insights
- **Multi-Channel Integration**: Works seamlessly with Microsoft Teams, Slack, or as a standalone web application
- **Conversational Interface**: Natural chatbot-driven feedback collection that feels like a conversation
- **Actionable Insights**: From sentiment analysis to predictive analytics, turn feedback into action
- **Scalable & Flexible**: Supports peer-to-peer, 360-degree, pulse surveys, and custom feedback types

### Target Users

#### Employees
- Provide feedback through conversational chatbot interface
- Receive personalized feedback and development plans
- View personal analytics and trends
- Track assigned action items

#### Managers
- Access team analytics and performance insights
- Identify team members needing attention
- Assign and track follow-up actions
- Generate executive summaries

#### Administrators
- Configure feedback cycles and policies
- Monitor system health and AI agent activity
- Integrate with enterprise platforms
- Manage organizational settings

### Technology Stack Overview

**Backend:**
- Node.js 18+ with TypeScript
- Express.js REST API
- SQLite (development) / PostgreSQL (production)
- Microsoft Graph SDK for Teams integration
- OpenAI API for AI-powered analysis
- JWT authentication

**Frontend:**
- React 18 with TypeScript
- Vite build tool
- Tailwind CSS + shadcn/ui components
- Chart.js for visualizations
- React Router for navigation

**AI & Integration:**
- 12 specialized AI agents (mocked with realistic behavior)
- Microsoft Graph API for collaboration data
- Adaptive Cards for Teams notifications
- Bot Framework for Teams chatbot
- OpenAI GPT-3.5/4 for sentiment analysis

---

## System Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph clients[Client Applications]
        web[Web Application]
        teams[Microsoft Teams]
        slack[Slack Integration]
    end
    
    subgraph backend[Backend Services]
        api[Express API Server]
        auth[Authentication Service]
        agents[AI Agents Layer]
        services[Core Services]
    end
    
    subgraph data[Data Layer]
        db[(SQLite/PostgreSQL)]
        graph[Microsoft Graph API]
        openai[OpenAI API]
    end
    
    subgraph aiAgents[12 AI Agents]
        quality[Quality Coach]
        scheduler[Intelligent Scheduler]
        insights[Insight Synthesis]
        coach[Development Coach]
        anomaly[Anomaly Detector]
        summarizer[Executive Summarizer]
        actions[Action Recommender]
        matcher[Peer Matcher]
        enhancer[Conversational Enhancer]
        predict[Predictive Analytics]
        bias[Bias Detector]
        monitor[Agent Monitor]
    end
    
    web --> api
    teams --> api
    slack --> api
    
    api --> auth
    api --> agents
    api --> services
    
    agents --> aiAgents
    
    services --> db
    services --> graph
    services --> openai
    
    aiAgents --> db
```

### Backend Architecture

**Directory Structure:**
```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts          # Database connection & queries
│   │   └── migrate.ts            # Database migrations
│   ├── integrations/
│   │   ├── microsoft-graph.ts    # Microsoft Graph API client
│   │   └── adaptive-cards.ts     # Teams Adaptive Cards
│   ├── models/
│   │   ├── Employee.ts
│   │   ├── FeedbackCycle.ts
│   │   ├── FeedbackRequest.ts
│   │   └── FeedbackResponse.ts
│   ├── routes/
│   │   ├── auth.routes.ts        # Authentication endpoints
│   │   ├── employees.routes.ts   # Employee management
│   │   ├── cycles.routes.ts      # Feedback cycles
│   │   ├── feedback.routes.ts    # Feedback requests/responses
│   │   ├── analytics.routes.ts   # Analytics & reporting
│   │   ├── chatbot.routes.ts     # Chatbot API
│   │   ├── agents.routes.ts      # AI agents API
│   │   ├── pulse.routes.ts       # Pulse surveys
│   │   ├── actions.routes.ts     # Action tracking
│   │   └── notifications.routes.ts
│   ├── services/
│   │   ├── agents/               # 12 AI agents
│   │   ├── collaboration-tracker.ts
│   │   ├── peer-ranker.ts
│   │   ├── feedback-assigner.ts
│   │   ├── sentiment-analyzer.ts
│   │   ├── notification-service.ts
│   │   ├── reminder-system.ts
│   │   └── structured-prompts.ts
│   └── server.ts                 # Main server entry
└── package.json
```

### Frontend Architecture

**Directory Structure:**
```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/                   # shadcn/ui components
│   │   ├── Layout.tsx            # Main layout
│   │   ├── ChatWidget.tsx        # Chatbot widget
│   │   └── AgentStatus.tsx       # Agent monitoring
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── EmployeeDashboard.tsx
│   │   ├── ManagerDashboard.tsx
│   │   ├── AgentDashboard.tsx
│   │   ├── ProvideFeedback.tsx
│   │   └── MyFeedback.tsx
│   ├── context/
│   │   └── AuthContext.tsx       # Authentication state
│   ├── services/
│   │   └── api.ts                # API client
│   ├── App.tsx
│   └── main.tsx
└── package.json
```

### Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant AIAgents
    participant Database
    participant MSGraph
    
    User->>Frontend: Provide Feedback
    Frontend->>API: POST /api/feedback/responses
    API->>AIAgents: Quality Coach Analysis
    AIAgents-->>API: Suggestions
    API->>AIAgents: Sentiment Analysis
    AIAgents-->>API: Sentiment Score
    API->>Database: Store Feedback
    API->>AIAgents: Anomaly Detection
    AIAgents->>Database: Check Historical Data
    AIAgents-->>API: Anomaly Report
    API->>MSGraph: Send Teams Notification
    API-->>Frontend: Success Response
    Frontend-->>User: Confirmation
```

---

## AI Agents System

The system employs 12 specialized AI agents that work together to enhance the feedback experience, ensure quality, and provide actionable insights.

### Agent Overview

| Agent | Purpose | Status |
|-------|---------|--------|
| Feedback Quality Coach | Real-time feedback quality improvement | ✅ Active |
| Intelligent Scheduler | Optimal timing for feedback requests | ✅ Active |
| Insight Synthesis | Generate actionable insights | ✅ Active |
| Development Coach | Personalized development plans | ✅ Active |
| Anomaly Detector | Early warning system for issues | ✅ Active |
| Executive Summarizer | Concise summaries for leadership | ✅ Active |
| Action Recommender | Suggest follow-up actions | ✅ Active |
| Enhanced Peer Matcher | Optimal peer selection with diversity | ✅ Active |
| Conversational Enhancer | Improve chatbot interactions | ✅ Active |
| Predictive Analytics | Forecast trends and outcomes | ✅ Active |
| Bias Detector | Identify and mitigate biases | ✅ Active |
| Agent Monitor | Monitor all agent health | ✅ Active |

### 1. Feedback Quality Coach

**Purpose:** Provides real-time suggestions to improve feedback quality during the writing process.

**Key Features:**
- Detects vague language and suggests specificity
- Ensures examples are provided
- Checks for constructive tone
- Validates completeness before submission
- Provides role-specific examples

**API Endpoints:**
```
POST /api/agents/quality-coach/analyze
GET /api/agents/quality-coach/examples/:role/:field
```

**Example Usage:**
```bash
curl -X POST http://localhost:3000/api/agents/quality-coach/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "feedbackText": "Good work on the project",
    "field": "strengths",
    "requesterRole": "Software Engineer"
  }'
```

**Response:**
```json
{
  "suggestions": [
    {
      "type": "specificity",
      "message": "Try to be more specific. Instead of 'good work', describe what made it good.",
      "severity": "high",
      "field": "strengths"
    },
    {
      "type": "example",
      "message": "Add a specific example or situation.",
      "severity": "medium",
      "field": "strengths"
    }
  ]
}
```

### 2. Intelligent Scheduler

**Purpose:** Finds optimal times for feedback requests based on historical patterns and workload.

**Key Features:**
- Analyzes completion patterns
- Avoids busy periods (end of sprint, meetings)
- Estimates completion probability
- Provides scheduling insights

**API Endpoints:**
```
GET /api/agents/scheduler/optimal-time/:employeeId
GET /api/agents/scheduler/insights/:employeeId
```

**Example Response:**
```json
{
  "recommendedTime": "2024-01-15T10:00:00Z",
  "confidence": 0.85,
  "reasoning": "Historically completes feedback on Monday mornings",
  "avoidTimes": ["Friday afternoons", "Sprint planning days"]
}
```

### 3. Insight Synthesis

**Purpose:** Generates actionable insights from feedback data at employee, team, and organization levels.

**Key Features:**
- Employee-level insights
- Team trend analysis
- Cross-functional insights
- Theme extraction
- Strength and weakness identification

**API Endpoints:**
```
GET /api/agents/insights/employee/:employeeId
GET /api/agents/insights/team/:managerId
GET /api/agents/insights/executive-summary
```

**Example Response:**
```json
{
  "insights": [
    {
      "type": "strength",
      "title": "Strong Collaboration Skills",
      "description": "Consistently praised for cross-functional collaboration",
      "evidence": ["3 mentions in recent feedback"],
      "confidence": 0.92
    },
    {
      "type": "improvement",
      "title": "Documentation Could Be Enhanced",
      "description": "Multiple feedbacks mention need for better documentation",
      "actionable": true,
      "suggestedActions": ["Technical writing course", "Documentation templates"]
    }
  ]
}
```

### 4. Development Coach

**Purpose:** Creates personalized development plans based on feedback themes.

**Key Features:**
- Analyzes feedback to identify growth areas
- Recommends courses, mentors, projects
- Tracks progress on development goals
- Provides role-specific recommendations

**API Endpoints:**
```
GET /api/agents/development/plan/:employeeId
GET /api/agents/development/recommendations/:employeeId
GET /api/agents/development/progress/:employeeId
```

**Example Development Plan:**
```json
{
  "employeeId": 1,
  "currentStrengths": ["Problem Solving", "Technical Skills", "Collaboration"],
  "focusAreas": ["communication", "leadership"],
  "recommendations": [
    {
      "type": "course",
      "title": "Effective Communication Workshop",
      "description": "Improve written and verbal communication",
      "priority": "high",
      "estimatedImpact": "High - directly addresses feedback themes",
      "resource": "Internal Learning Platform"
    },
    {
      "type": "mentor",
      "title": "Find a Leadership Mentor",
      "description": "Connect with senior leaders for guidance",
      "priority": "high",
      "estimatedImpact": "High - personalized guidance"
    }
  ],
  "timeline": "3-6 months"
}
```

### 5. Anomaly Detector

**Purpose:** Early warning system that detects concerning patterns before they become serious issues.

**Key Features:**
- Rating drop detection
- Sentiment shift monitoring
- Completion rate tracking
- Quality degradation alerts
- Team conflict detection

**API Endpoints:**
```
GET /api/agents/anomalies/scan
GET /api/agents/anomalies/employee/:employeeId
GET /api/agents/anomalies/recent
```

**Example Anomaly:**
```json
{
  "type": "rating_drop",
  "severity": "high",
  "title": "Significant Rating Drop Detected",
  "description": "John's average rating dropped from 4.5 to 2.8 over the past 30 days",
  "affectedEntity": {
    "type": "employee",
    "id": 5,
    "name": "John Doe"
  },
  "detectedAt": "2024-01-20T10:00:00Z",
  "recommendedAction": "Schedule a 1-on-1 to understand what changed",
  "confidence": 0.85
}
```

### 6. Executive Summarizer

**Purpose:** Generates concise, executive-level summaries of feedback trends and insights.

**Key Features:**
- One-page summary reports
- Department/team/organization summaries
- Key metrics extraction
- Trend visualization
- Actionable recommendations

**API Endpoints:**
```
GET /api/agents/insights/executive-summary?scope=organization
GET /api/agents/insights/executive-report?scope=team&id=3
```

**Example Summary:**
```markdown
**Team Feedback Summary - January 2024**

**Overview:**
- Total Employees: 12
- Feedback Responses: 36
- Average Rating: 4.2/5.0
- Completion Rate: 87%

**Key Insights:**
- Strong technical performance across the team
- Communication could be improved in 3 team members
- High engagement and morale

**Performance Trends:**
- Overall performance is strong
- Feedback quality has maintained high standards
- Team engagement is excellent

**Recommendations:**
- Continue current feedback practices
- Invest in communication training
- Recognize top performers
```

### 7. Action Recommender

**Purpose:** Suggests specific, actionable follow-ups based on feedback content and patterns.

**Key Features:**
- Employee-specific recommendations
- Team-level initiatives
- Training suggestions
- Recognition opportunities
- Support interventions

**API Endpoints:**
```
GET /api/agents/actions/recommendations?employeeId=1
GET /api/agents/actions/feedback/:responseId
```

**Example Recommendations:**
```json
{
  "recommendations": [
    {
      "type": "one_on_one",
      "title": "Schedule Supportive 1-on-1",
      "description": "Recent feedback indicates support may be needed",
      "priority": "high",
      "suggestedFor": {
        "type": "employee",
        "id": 5,
        "name": "John Doe"
      },
      "estimatedImpact": "High - addresses concerns early",
      "relatedFeedback": [123, 124]
    },
    {
      "type": "training",
      "title": "Communication Skills Training",
      "description": "Multiple feedback providers mentioned communication",
      "priority": "medium",
      "estimatedImpact": "Medium - addresses recurring theme"
    }
  ]
}
```

### 8. Enhanced Peer Matcher

**Purpose:** Optimizes peer selection for feedback with diversity and cross-functional considerations.

**Key Features:**
- Collaboration-based ranking
- Cross-functional matching
- Diversity scoring
- Balanced peer networks
- Fresh perspective prioritization

**API Endpoints:**
```
GET /api/agents/peer-matching/:employeeId?count=3
GET /api/agents/peer-matching/balanced/:employeeId
```

**Example Match:**
```json
{
  "matches": [
    {
      "peerId": 12,
      "peerName": "Sarah Williams",
      "matchScore": 0.92,
      "reasons": [
        "High collaboration frequency",
        "Cross-functional perspective",
        "Fresh perspective"
      ],
      "diversityFactors": [
        "Different department",
        "Different role",
        "Haven't provided feedback recently"
      ]
    }
  ]
}
```

### 9. Conversational Enhancer

**Purpose:** Makes chatbot interactions more natural, contextual, and engaging.

**Key Features:**
- Message personalization
- Context-aware responses
- Encouragement and motivation
- Contextual examples
- Follow-up question handling

**API Endpoints:**
```
POST /api/agents/conversation/enhance
GET /api/agents/conversation/examples/:employeeId/:requesterId/:field
```

**Example Enhancement:**
```json
{
  "original": "Provide feedback for John",
  "enhanced": "Hi Sarah! 👋 I'd like to get your feedback on John Doe (Senior Developer). You've been collaborating closely on the authentication service project. Your insights on his technical approach and collaboration style would be valuable for his growth. Ready to start?"
}
```

### 10. Predictive Analytics

**Purpose:** Forecasts future trends and identifies potential risks before they materialize.

**Key Features:**
- Performance trend prediction
- Completion rate forecasting
- At-risk employee identification
- Team health prediction
- Optimal cycle timing

**API Endpoints:**
```
GET /api/agents/predictions/employee/:employeeId
GET /api/agents/predictions/cycle/:cycleId
GET /api/agents/predictions/at-risk
GET /api/agents/predictions/team-health/:managerId
```

**Example Prediction:**
```json
{
  "predictions": [
    {
      "metric": "Overall Rating",
      "currentValue": 4.2,
      "predictedValue": 4.5,
      "confidence": 0.75,
      "trend": "increasing",
      "timeframe": "Next 30 days"
    },
    {
      "metric": "Team Sentiment",
      "currentValue": 0.65,
      "predictedValue": 0.70,
      "confidence": 0.70,
      "trend": "increasing",
      "timeframe": "Next quarter"
    }
  ]
}
```

### 11. Bias Detector

**Purpose:** Identifies and helps mitigate unconscious biases in feedback.

**Key Features:**
- Gender bias detection
- Role-based bias detection
- Department bias detection
- Organization-wide bias analysis
- Alternative language suggestions

**API Endpoints:**
```
GET /api/agents/bias/analyze/:responseId
GET /api/agents/bias/organization
```

**Example Detection:**
```json
{
  "indicators": [
    {
      "type": "gender",
      "severity": "medium",
      "description": "Potentially gender-biased language detected: 'aggressive'",
      "evidence": ["Term 'aggressive' found in feedback"],
      "recommendation": "Consider using more neutral terms like: assertive, direct, decisive"
    }
  ]
}
```

### 12. Agent Monitor

**Purpose:** Monitors the health, activity, and performance of all AI agents.

**Key Features:**
- Real-time agent status
- Health checks
- Performance metrics
- Activity logging
- Alert system

**API Endpoints:**
```
GET /api/agents/status
GET /api/agents/health
GET /api/agents/activity
```

**Example Status:**
```json
{
  "agents": [
    {
      "name": "Feedback Quality Coach",
      "isActive": true,
      "lastActivity": "2024-01-20T10:30:00Z",
      "suggestionsProvided": 423,
      "avgQualityImprovement": "23%"
    },
    {
      "name": "Anomaly Detector",
      "isActive": true,
      "lastActivity": "2024-01-20T10:25:00Z",
      "anomaliesDetected": 5,
      "criticalAlerts": 1
    }
  ],
  "metrics": {
    "totalAgents": 12,
    "activeAgents": 12,
    "avgResponseTime": "45ms",
    "systemHealth": "excellent"
  }
}
```

---

## Integration Guide

The Employee Feedback System can be integrated into multiple platforms and workflows.

### Integration Options

1. **Microsoft Teams** - Native bot and adaptive cards
2. **Slack** - Bot integration with interactive messages
3. **Web Widget** - Embeddable chat widget
4. **REST API** - Direct API integration
5. **Webhooks** - Event-driven integration

### Microsoft Teams Integration

#### Prerequisites
- Azure AD tenant with admin access
- Microsoft 365 subscription with Teams
- Azure AD app registration

#### Step 1: Azure AD App Registration

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to Azure Active Directory → App registrations
3. Click "New registration"
4. Fill in:
   - Name: `Feedback System`
   - Supported accounts: `Accounts in this organizational directory only`
5. Note the **Application (client) ID** and **Directory (tenant) ID**

#### Step 2: Create Client Secret

1. Go to Certificates & secrets
2. Click "New client secret"
3. Set expiration (24 months recommended)
4. Copy the secret VALUE immediately

#### Step 3: Configure API Permissions

Add these Microsoft Graph permissions:

**User Data:**
- `User.Read.All` - Read all users' full profiles

**Calendar Data:**
- `Calendars.Read` - Read calendars in all mailboxes

**Chat Data:**
- `Chat.Read.All` - Read all chat messages
- `ChatMessage.Read.All` - Read all chat messages

**Files Data:**
- `Files.Read.All` - Read files in all site collections
- `Sites.Read.All` - Read items in all site collections

**Teams Data:**
- `Team.ReadBasic.All` - Read teams basic info
- `TeamMember.Read.All` - Read team members

Click "Grant admin consent" for your organization.

#### Step 4: Configure Backend

Update your `.env` file:

```env
# Azure AD Configuration
AZURE_TENANT_ID=your_tenant_id_here
AZURE_CLIENT_ID=your_client_id_here
AZURE_CLIENT_SECRET=your_client_secret_here

# Application URLs
FRONTEND_URL=https://your-frontend-url.com
BACKEND_URL=https://your-backend-url.com
```

#### Step 5: Create Teams App Manifest

Create `manifest.json`:

```json
{
  "$schema": "https://developer.microsoft.com/json-schemas/teams/v1.16/MicrosoftTeams.schema.json",
  "manifestVersion": "1.16",
  "version": "1.0.0",
  "id": "YOUR_APP_ID",
  "packageName": "com.company.feedbacksystem",
  "developer": {
    "name": "Your Company",
    "websiteUrl": "https://your-website.com",
    "privacyUrl": "https://your-website.com/privacy",
    "termsOfUseUrl": "https://your-website.com/terms"
  },
  "name": {
    "short": "Feedback System",
    "full": "Employee Feedback System"
  },
  "description": {
    "short": "Manage employee feedback",
    "full": "A comprehensive system for collecting, analyzing, and acting on employee feedback"
  },
  "icons": {
    "color": "color.png",
    "outline": "outline.png"
  },
  "accentColor": "#0078D4",
  "staticTabs": [
    {
      "entityId": "dashboard",
      "name": "Dashboard",
      "contentUrl": "https://your-frontend-url.com/employee",
      "scopes": ["personal"]
    }
  ],
  "bots": [
    {
      "botId": "YOUR_BOT_APP_ID",
      "scopes": ["personal", "team"],
      "commandLists": [
        {
          "scopes": ["personal"],
          "commands": [
            {
              "title": "My Feedback",
              "description": "View your feedback"
            },
            {
              "title": "Pending Requests",
              "description": "See pending feedback requests"
            }
          ]
        }
      ]
    }
  ],
  "permissions": ["identity", "messageTeamMembers"],
  "validDomains": [
    "your-backend-url.com",
    "your-frontend-url.com"
  ]
}
```

#### Step 6: Adaptive Cards

The system automatically sends adaptive cards for:
- New feedback requests
- Feedback received notifications
- Reminders
- Weekly digests

Example adaptive card:

```json
{
  "type": "AdaptiveCard",
  "version": "1.4",
  "body": [
    {
      "type": "TextBlock",
      "text": "New Feedback Request",
      "weight": "Bolder",
      "size": "Large"
    },
    {
      "type": "TextBlock",
      "text": "Hi John! You have a new feedback request from Sarah Williams.",
      "wrap": true
    },
    {
      "type": "FactSet",
      "facts": [
        {
          "title": "For:",
          "value": "Sarah Williams"
        },
        {
          "title": "Role:",
          "value": "Backend Developer"
        },
        {
          "title": "Due Date:",
          "value": "Jan 25, 2024"
        }
      ]
    }
  ],
  "actions": [
    {
      "type": "Action.OpenUrl",
      "title": "Provide Feedback",
      "url": "https://your-app.com/feedback/123"
    }
  ]
}
```

### Slack Integration

#### Step 1: Create Slack App

1. Go to [Slack API](https://api.slack.com/apps)
2. Click "Create New App"
3. Choose "From scratch"
4. Name: "Feedback System"
5. Select your workspace

#### Step 2: Configure Bot Permissions

Add these OAuth scopes:
- `chat:write` - Send messages
- `chat:write.public` - Send messages to public channels
- `users:read` - View users
- `im:write` - Open direct messages

#### Step 3: Install App to Workspace

1. Click "Install to Workspace"
2. Authorize the app
3. Copy the Bot User OAuth Token

#### Step 4: Configure Webhook

```javascript
const { WebClient } = require('@slack/web-api');

const client = new WebClient(process.env.SLACK_BOT_TOKEN);

// Send feedback request
async function sendFeedbackRequest(userId, requesterName) {
  await client.chat.postMessage({
    channel: userId,
    blocks: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `Hi! You have a new feedback request from *${requesterName}*`
        }
      },
      {
        type: "actions",
        elements: [
          {
            type: "button",
            text: { type: "plain_text", text: "Provide Feedback" },
            action_id: "start_feedback",
            url: "https://your-app.com/feedback"
          }
        ]
      }
    ]
  });
}
```

### Web Widget Integration

Embed the feedback chatbot widget into any web application.

#### Installation

```html
<!-- Add to your HTML -->
<div id="feedback-chat-root"></div>

<script src="https://your-domain.com/feedback-widget.js"></script>
<script>
  FeedbackChat.init({
    apiUrl: 'https://your-feedback-api.com',
    employeeId: 'current-user-id',
    employeeName: 'John Doe',
    position: 'bottom-right', // or 'bottom-left'
    autoOpen: false, // Set to true to open automatically
    theme: {
      primaryColor: '#0078D4',
      headerColor: '#005A9E'
    }
  });
</script>
```

#### Customization

```css
/* Override chat widget styles */
.feedback-chat-widget {
  font-family: 'Your Font', sans-serif;
}

.feedback-chat-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.feedback-message.user .message-content {
  background: #0078D4;
  color: white;
}
```

### REST API Integration

Use the REST API directly for custom integrations.

#### Authentication

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@company.com"
  }'
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "employee": {
    "id": 1,
    "email": "user@company.com",
    "name": "John Doe",
    "isManager": false
  }
}
```

#### Using the Token

```bash
curl -X GET http://localhost:3000/api/feedback/requests/pending?employeeId=1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Webhook Integration

Receive real-time notifications about events.

#### Configure Webhook

```bash
curl -X POST http://localhost:3000/api/admin/webhooks \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://your-service.com/webhook",
    "events": ["feedback.submitted", "cycle.completed", "anomaly.detected"],
    "secret": "your_webhook_secret"
  }'
```

#### Handle Webhook Events

```javascript
app.post('/webhook', (req, res) => {
  const signature = req.headers['x-feedback-signature'];
  const payload = req.body;
  
  // Verify signature
  const expectedSignature = crypto
    .createHmac('sha256', WEBHOOK_SECRET)
    .update(JSON.stringify(payload))
    .digest('hex');
  
  if (signature !== expectedSignature) {
    return res.status(401).send('Invalid signature');
  }
  
  // Process event
  switch (payload.event) {
    case 'feedback.submitted':
      console.log('New feedback:', payload.data);
      break;
    case 'anomaly.detected':
      console.log('Anomaly detected:', payload.data);
      // Send alert
      break;
  }
  
  res.status(200).send('OK');
});
```

---

## Core Features

### 1. Automated Peer Ranking

The system uses collaboration data from Microsoft Teams to automatically rank and select the best peers for feedback.

**How It Works:**

1. **Data Collection**: Collects interaction data from Teams:
   - Meeting attendance and duration
   - Chat messages
   - File collaborations
   - Email interactions

2. **Collaboration Scoring**: Calculates scores based on:
   - Frequency of interaction
   - Recency of interaction
   - Type of interaction
   - Duration of collaboration

3. **Peer Ranking**: Ranks all potential peers for each employee

4. **Smart Selection**: Selects peers considering:
   - Collaboration score
   - Cross-functional diversity
   - Recent feedback history
   - Role diversity

**API Endpoints:**
```
GET /api/employees/:id/rankings
GET /api/employees/:id/collaborations
```

### 2. Feedback Cycles

Create structured feedback cycles for regular feedback collection.

**Cycle Types:**

- **Peer Feedback**: Colleagues at same level
- **360-Degree**: Manager, peers, and direct reports
- **Pulse Surveys**: Quick check-ins
- **Custom**: Flexible configuration

**Creating a Cycle:**

```bash
curl -X POST http://localhost:3000/api/cycles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Q1 2024 Feedback Cycle",
    "type": "peer",
    "start_date": "2024-01-01T00:00:00Z",
    "end_date": "2024-01-14T23:59:59Z",
    "config": {
      "peers_per_employee": 3,
      "auto_assign": true,
      "include_manager": false
    }
  }'
```

**Cycle Configuration Options:**

```typescript
{
  peers_per_employee: number;      // How many peers to select
  auto_assign: boolean;            // Automatic peer assignment
  include_manager: boolean;        // Include manager feedback
  include_reports: boolean;        // Include direct reports
  allow_anonymous: boolean;        // Allow anonymous feedback
  reminder_frequency: string;      // "daily" | "weekly"
  escalation_enabled: boolean;     // Escalate overdue requests
}
```

### 3. Conversational Chatbot

Natural, conversational interface for collecting feedback.

**Chat Flow:**

```mermaid
stateDiagram-v2
    [*] --> Greeting
    Greeting --> Collecting: User accepts
    Greeting --> Snoozed: User postpones
    Collecting --> Collecting: Answer questions
    Collecting --> Review: All questions answered
    Review --> Completed: User submits
    Review --> Collecting: User edits
    Completed --> [*]
    Snoozed --> [*]
```

**Features:**
- One peer per session (focused feedback)
- Guided questions based on roles
- Real-time quality suggestions
- Progress tracking
- Review before submit

**API Endpoints:**
```
POST /api/chatbot/sessions/init
POST /api/chatbot/sessions/:sessionId/message
GET /api/chatbot/sessions/active/:employeeId
```

### 4. Sentiment Analysis

AI-powered sentiment analysis using OpenAI GPT-3.5/4.

**Analysis Includes:**
- Sentiment score (-1 to 1)
- Sentiment label (positive/negative/neutral)
- Key themes extraction
- Quality score
- Constructiveness assessment

**Fallback Analysis:**
If OpenAI is unavailable, uses keyword-based analysis.

**Example:**
```json
{
  "sentiment_score": 0.75,
  "sentiment_label": "positive",
  "themes": ["collaboration", "technical skills", "problem solving"],
  "keywords": ["excellent", "helpful", "innovative"],
  "is_constructive": true,
  "quality_score": 85
}
```

### 5. Analytics & Reporting

Comprehensive analytics at multiple levels.

**Employee Analytics:**
- Average ratings over time
- Sentiment trends
- Feedback themes
- Strengths and improvement areas
- Comparison to team average

**Team Analytics:**
- Team performance metrics
- Sentiment distribution
- Completion rates
- Top performers
- Employees needing attention

**Organization Analytics:**
- Overall metrics
- Department comparison
- Trend analysis
- Participation rates
- Quality metrics

**Export Options:**
- CSV export
- PDF reports
- Executive summaries

**API Endpoints:**
```
GET /api/analytics/overall
GET /api/analytics/employee/:employeeId
GET /api/analytics/team/:managerId
GET /api/analytics/trends
GET /api/analytics/export
```

### 6. Pulse Surveys

Quick, frequent check-ins on specific topics.

**Creating a Pulse Survey:**

```bash
curl -X POST http://localhost:3000/api/pulse \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Weekly Check-in",
    "question": "How satisfied are you with your work this week?",
    "scale_min": 1,
    "scale_max": 5,
    "labels": {
      "1": "Very Dissatisfied",
      "5": "Very Satisfied"
    },
    "target_audience": "all"
  }'
```

**Features:**
- Custom scales (1-5, 1-10, etc.)
- Optional labels
- Target specific groups
- Anonymous responses
- Real-time results

### 7. Action Tracking

Track follow-up actions from feedback.

**Creating an Action:**

```bash
curl -X POST http://localhost:3000/api/actions \
  -H "Content-Type: application/json" \
  -d '{
    "employee_id": 5,
    "assigned_by": 3,
    "response_id": 123,
    "action_type": "training",
    "title": "Complete Communication Workshop",
    "description": "Based on feedback, focus on improving presentation skills",
    "due_date": "2024-02-01T00:00:00Z"
  }'
```

**Action Types:**
- Training
- One-on-one meeting
- Mentorship
- Project assignment
- Recognition
- Support intervention

**Tracking:**
- Status: pending, in_progress, completed, cancelled
- Due dates and reminders
- Completion tracking
- Impact assessment

### 8. Notification System

Multi-channel notification delivery.

**Notification Types:**
- New feedback request
- Feedback received
- Reminders (escalating urgency)
- Weekly digests
- Action assignments
- Anomaly alerts

**Delivery Channels:**
- Microsoft Teams (Adaptive Cards)
- Email
- In-app notifications
- Slack (if configured)

**Smart Reminders:**
- Automatic escalation
- Optimal timing
- Personalized messages
- Manager escalation for overdue

---

## API Reference

### Authentication

#### POST /api/auth/login
Login to the system.

**Request:**
```json
{
  "email": "user@company.com"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "employee": {
    "id": 1,
    "email": "user@company.com",
    "name": "John Doe",
    "department": "Engineering",
    "role": "Software Engineer",
    "isManager": false
  }
}
```

#### GET /api/auth/me
Get current authenticated user.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "id": 1,
  "email": "user@company.com",
  "name": "John Doe",
  "department": "Engineering",
  "role": "Software Engineer",
  "isManager": false
}
```

### Employees

#### GET /api/employees
Get all employees.

**Response:**
```json
{
  "employees": [
    {
      "id": 1,
      "email": "john.doe@company.com",
      "name": "John Doe",
      "department": "Engineering",
      "role": "Software Engineer",
      "manager_id": 3
    }
  ]
}
```

#### GET /api/employees/:id
Get employee by ID.

#### GET /api/employees/:id/rankings
Get peer rankings for an employee.

**Response:**
```json
{
  "rankings": [
    {
      "peer_id": 12,
      "peer_name": "Sarah Williams",
      "collaboration_score": 0.92,
      "rank_position": 1,
      "interaction_types": ["meetings", "chats", "files"]
    }
  ]
}
```

#### GET /api/employees/:id/collaborations
Get collaboration data for an employee.

#### POST /api/employees/seed
Seed sample employees (development only).

### Feedback Cycles

#### POST /api/cycles
Create a new feedback cycle.

**Request:**
```json
{
  "name": "Q1 2024 Peer Feedback",
  "type": "peer",
  "start_date": "2024-01-01T00:00:00Z",
  "end_date": "2024-01-14T23:59:59Z",
  "config": {
    "peers_per_employee": 3,
    "auto_assign": true,
    "include_manager": false
  }
}
```

#### GET /api/cycles/active
Get all active cycles.

#### GET /api/cycles/:id
Get cycle by ID.

#### GET /api/cycles/:id/stats
Get cycle statistics.

**Response:**
```json
{
  "cycle_id": "cycle_123",
  "total_requests": 45,
  "completed": 38,
  "pending": 7,
  "completion_rate": 0.84,
  "avg_response_time_hours": 36,
  "sentiment_distribution": {
    "positive": 32,
    "neutral": 5,
    "negative": 1
  }
}
```

### Feedback Requests

#### GET /api/feedback/requests/pending
Get pending feedback requests.

**Query Parameters:**
- `employeeId` (required): Employee ID
- `providerId`: Filter by provider

**Response:**
```json
{
  "requests": [
    {
      "id": 123,
      "requester_id": 5,
      "requester_name": "Sarah Williams",
      "requester_role": "Backend Developer",
      "requester_department": "Engineering",
      "provider_id": 1,
      "cycle_id": "cycle_123",
      "status": "pending",
      "due_date": "2024-01-25T23:59:59Z",
      "assigned_at": "2024-01-15T10:00:00Z"
    }
  ]
}
```

#### GET /api/feedback/requests/sent
Get feedback requests sent by an employee.

**Query Parameters:**
- `requesterId` (required): Employee ID

### Feedback Responses

#### POST /api/feedback/responses
Submit feedback response.

**Request:**
```json
{
  "request_id": 123,
  "requester_id": 5,
  "provider_id": 1,
  "strengths": "Excellent problem-solving skills and code quality...",
  "areas_for_improvement": "Could improve code review comments...",
  "specific_examples": "During the authentication module project...",
  "actionable_suggestions": "Consider documenting complex algorithms...",
  "overall_rating": 4,
  "collaboration_rating": 5,
  "communication_rating": 4,
  "technical_rating": 5,
  "is_anonymous": false
}
```

**Response:**
```json
{
  "id": 456,
  "request_id": 123,
  "submitted_at": "2024-01-20T14:30:00Z",
  "analysis": {
    "sentiment_score": 0.75,
    "sentiment_label": "positive",
    "themes": ["problem solving", "code quality", "collaboration"],
    "quality_score": 88
  }
}
```

#### GET /api/feedback/responses/received
Get feedback received by an employee.

**Query Parameters:**
- `employeeId` (required): Employee ID
- `limit`: Number of results (default: 10)

### Analytics

#### GET /api/analytics/overall
Get overall system analytics.

**Response:**
```json
{
  "total_employees": 150,
  "total_feedback": 450,
  "avg_rating": 4.2,
  "completion_rate": 0.87,
  "sentiment_distribution": {
    "positive": 380,
    "neutral": 60,
    "negative": 10
  },
  "top_themes": [
    "collaboration",
    "technical skills",
    "communication"
  ]
}
```

#### GET /api/analytics/employee/:employeeId
Get analytics for a specific employee.

**Response:**
```json
{
  "employee_id": 1,
  "total_feedback_received": 12,
  "avg_rating": 4.5,
  "sentiment_trend": "positive",
  "strengths": ["problem solving", "collaboration", "innovation"],
  "improvement_areas": ["documentation", "time management"],
  "rating_trend": [
    { "date": "2024-01-01", "rating": 4.2 },
    { "date": "2024-01-15", "rating": 4.5 }
  ]
}
```

#### GET /api/analytics/team/:managerId
Get analytics for a manager's team.

**Response:**
```json
{
  "team_size": 8,
  "total_feedback": 24,
  "avg_rating": 4.2,
  "completion_rate": 0.90,
  "sentiment_distribution": {
    "positive": 20,
    "neutral": 3,
    "negative": 1
  },
  "top_performers": [
    { "id": 5, "name": "Sarah Williams", "avg_rating": 4.8 }
  ],
  "needs_attention": [
    { "id": 7, "name": "Mike Johnson", "avg_rating": 3.2, "reason": "Rating drop" }
  ]
}
```

#### GET /api/analytics/trends
Get trend data.

**Query Parameters:**
- `startDate`: Start date (ISO 8601)
- `endDate`: End date (ISO 8601)
- `metric`: Metric to track (ratings, sentiment, completion)

#### GET /api/analytics/export
Export analytics data as CSV.

### Pulse Surveys

#### POST /api/pulse
Create a pulse survey.

**Request:**
```json
{
  "title": "Weekly Check-in",
  "question": "How satisfied are you with your work this week?",
  "scale_min": 1,
  "scale_max": 5,
  "labels": {
    "1": "Very Dissatisfied",
    "5": "Very Satisfied"
  }
}
```

#### GET /api/pulse
Get all pulse surveys.

#### GET /api/pulse/:id
Get pulse survey by ID.

#### POST /api/pulse/responses
Submit pulse survey response.

**Request:**
```json
{
  "survey_id": "pulse_123",
  "employee_id": 1,
  "response": 4,
  "comment": "Great week, productive sprint"
}
```

#### GET /api/pulse/:id/results
Get pulse survey results.

**Response:**
```json
{
  "survey_id": "pulse_123",
  "title": "Weekly Check-in",
  "total_responses": 45,
  "avg_score": 4.2,
  "distribution": {
    "1": 2,
    "2": 3,
    "3": 8,
    "4": 20,
    "5": 12
  }
}
```

### Actions

#### POST /api/actions
Create an action.

**Request:**
```json
{
  "employee_id": 5,
  "assigned_by": 3,
  "response_id": 123,
  "action_type": "training",
  "title": "Complete Communication Workshop",
  "description": "Focus on presentation skills",
  "due_date": "2024-02-01T00:00:00Z"
}
```

#### GET /api/actions/employee/:employeeId
Get actions for an employee.

#### GET /api/actions/assigned-by/:managerId
Get actions assigned by a manager.

#### PUT /api/actions/:id/status
Update action status.

**Request:**
```json
{
  "status": "completed",
  "notes": "Workshop completed successfully"
}
```

### Chatbot

#### POST /api/chatbot/sessions/init
Initialize a chat session.

**Request:**
```json
{
  "employeeId": 1
}
```

**Response:**
```json
{
  "hasRequests": true,
  "sessionId": "chat_1234567890_1",
  "state": "greeting",
  "message": "Hi John! I'd like to get your feedback on Sarah Williams...",
  "request": {
    "id": 123,
    "requesterName": "Sarah Williams",
    "requesterRole": "Backend Developer",
    "dueDate": "2024-01-25T23:59:59Z"
  },
  "totalPending": 3,
  "actions": [
    { "type": "button", "label": "Yes, let's start!", "action": "start_feedback" },
    { "type": "button", "label": "Remind me later", "action": "remind_later" }
  ]
}
```

#### POST /api/chatbot/sessions/:sessionId/message
Send a message or action to the chatbot.

**Request (Action):**
```json
{
  "action": "start_feedback"
}
```

**Request (Answer):**
```json
{
  "questionId": "strengths",
  "value": "Excellent problem-solving skills..."
}
```

**Response:**
```json
{
  "sessionId": "chat_1234567890_1",
  "state": "collecting",
  "message": "Great! Let's begin.\n\nQuestion 1 of 6:\n\nTechnical Strengths & Code Quality...",
  "question": {
    "id": "strengths",
    "title": "Technical Strengths & Code Quality",
    "description": "Identify specific strengths...",
    "placeholder": "Example: ...",
    "required": true
  },
  "context": {
    "currentQuestionIndex": 0,
    "totalQuestions": 6
  }
}
```

#### GET /api/chatbot/sessions/active/:employeeId
Get active session for an employee.

### AI Agents

#### GET /api/agents/status
Get status of all agents.

**Response:**
```json
{
  "agents": [
    {
      "name": "Feedback Quality Coach",
      "isActive": true,
      "lastActivity": "2024-01-20T10:30:00Z",
      "suggestionsProvided": 423,
      "avgQualityImprovement": "23%"
    }
  ],
  "metrics": {
    "totalAgents": 12,
    "activeAgents": 12,
    "avgResponseTime": "45ms"
  }
}
```

#### GET /api/agents/health
Health check for all agents.

#### POST /api/agents/quality-coach/analyze
Analyze feedback quality.

#### GET /api/agents/insights/employee/:employeeId
Get employee insights.

#### GET /api/agents/development/plan/:employeeId
Get development plan.

#### GET /api/agents/anomalies/scan
Scan for anomalies.

#### GET /api/agents/predictions/employee/:employeeId
Get performance predictions.

#### GET /api/agents/bias/analyze/:responseId
Analyze feedback for bias.

*For complete agent endpoints, see the [AI Agents System](#ai-agents-system) section.*

---

## Database Schema

### Entity Relationship Diagram

```mermaid
erDiagram
    employees ||--o{ feedback_requests : "requests"
    employees ||--o{ feedback_requests : "provides"
    employees ||--o{ feedback_responses : "receives"
    employees ||--o{ feedback_responses : "provides"
    employees ||--o{ collaborations : "has"
    employees ||--o{ peer_rankings : "ranks"
    employees ||--o{ actions : "assigned"
    
    feedback_cycles ||--o{ feedback_requests : "contains"
    feedback_requests ||--o| feedback_responses : "generates"
    feedback_responses ||--o| feedback_analysis : "analyzed"
    feedback_responses ||--o{ actions : "leads to"
    
    employees {
        int id PK
        string azure_id
        string email UK
        string name
        string department
        string role
        int manager_id FK
        int is_manager
        datetime created_at
    }
    
    collaborations {
        int id PK
        int employee_id FK
        int peer_id FK
        string interaction_type
        int interaction_count
        int total_minutes
        datetime last_interaction
    }
    
    peer_rankings {
        int id PK
        int employee_id FK
        int peer_id FK
        float collaboration_score
        int rank_position
        datetime calculated_at
    }
    
    feedback_cycles {
        string id PK
        string name
        string type
        datetime start_date
        datetime end_date
        string status
        json config
    }
    
    feedback_requests {
        int id PK
        int requester_id FK
        int provider_id FK
        string cycle_id FK
        string status
        datetime assigned_at
        datetime due_date
        datetime completed_at
    }
    
    feedback_responses {
        int id PK
        int request_id FK
        int requester_id FK
        int provider_id FK
        text strengths
        text areas_for_improvement
        text specific_examples
        int overall_rating
        datetime submitted_at
    }
    
    feedback_analysis {
        int id PK
        int response_id FK
        float sentiment_score
        string sentiment_label
        json themes
        int is_constructive
        float quality_score
    }
    
    actions {
        int id PK
        int response_id FK
        int employee_id FK
        int assigned_by FK
        string action_type
        string title
        string status
        datetime due_date
    }
```

### Core Tables

#### employees
Stores employee information and organizational hierarchy.

```sql
CREATE TABLE employees (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  azure_id TEXT UNIQUE,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  department TEXT,
  role TEXT,
  manager_id INTEGER,
  is_manager INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (manager_id) REFERENCES employees(id)
);
```

#### collaborations
Tracks interaction data from Microsoft Teams.

```sql
CREATE TABLE collaborations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  employee_id INTEGER NOT NULL,
  peer_id INTEGER NOT NULL,
  interaction_type TEXT NOT NULL,
  interaction_count INTEGER DEFAULT 1,
  total_minutes INTEGER DEFAULT 0,
  last_interaction DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(id),
  FOREIGN KEY (peer_id) REFERENCES employees(id),
  UNIQUE(employee_id, peer_id, interaction_type)
);
```

**Interaction Types:**
- `meeting` - Calendar meetings
- `chat` - Teams chat messages
- `email` - Email exchanges
- `file` - File collaborations

#### peer_rankings
Calculated collaboration scores for peer selection.

```sql
CREATE TABLE peer_rankings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  employee_id INTEGER NOT NULL,
  peer_id INTEGER NOT NULL,
  collaboration_score REAL NOT NULL,
  rank_position INTEGER NOT NULL,
  calculated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(id),
  FOREIGN KEY (peer_id) REFERENCES employees(id),
  UNIQUE(employee_id, peer_id)
);
```

#### feedback_cycles
Feedback collection periods.

```sql
CREATE TABLE feedback_cycles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT DEFAULT 'peer',
  start_date DATETIME NOT NULL,
  end_date DATETIME NOT NULL,
  status TEXT DEFAULT 'active',
  config JSON,
  created_by INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES employees(id)
);
```

**Cycle Types:**
- `peer` - Peer-to-peer feedback
- `360` - 360-degree feedback
- `upward` - Feedback to manager
- `downward` - Manager to direct reports
- `custom` - Custom configuration

#### feedback_requests
Assigned feedback tasks.

```sql
CREATE TABLE feedback_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  requester_id INTEGER NOT NULL,
  provider_id INTEGER NOT NULL,
  cycle_id TEXT NOT NULL,
  request_type TEXT DEFAULT 'peer',
  status TEXT DEFAULT 'pending',
  assigned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  due_date DATETIME NOT NULL,
  completed_at DATETIME,
  reminder_count INTEGER DEFAULT 0,
  last_reminder_at DATETIME,
  FOREIGN KEY (requester_id) REFERENCES employees(id),
  FOREIGN KEY (provider_id) REFERENCES employees(id),
  FOREIGN KEY (cycle_id) REFERENCES feedback_cycles(id)
);
```

**Status Values:**
- `pending` - Not yet completed
- `in_progress` - Started but not submitted
- `completed` - Submitted
- `cancelled` - Cancelled

#### feedback_responses
Submitted feedback.

```sql
CREATE TABLE feedback_responses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id INTEGER NOT NULL,
  requester_id INTEGER NOT NULL,
  provider_id INTEGER NOT NULL,
  strengths TEXT,
  areas_for_improvement TEXT,
  specific_examples TEXT,
  actionable_suggestions TEXT,
  additional_context TEXT,
  overall_rating INTEGER,
  collaboration_rating INTEGER,
  communication_rating INTEGER,
  technical_rating INTEGER,
  is_anonymous INTEGER DEFAULT 0,
  submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (request_id) REFERENCES feedback_requests(id),
  FOREIGN KEY (requester_id) REFERENCES employees(id),
  FOREIGN KEY (provider_id) REFERENCES employees(id)
);
```

#### feedback_analysis
AI-generated analysis of feedback.

```sql
CREATE TABLE feedback_analysis (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  response_id INTEGER NOT NULL,
  sentiment_score REAL,
  sentiment_label TEXT,
  themes JSON,
  keywords JSON,
  is_constructive INTEGER DEFAULT 0,
  quality_score REAL,
  processed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (response_id) REFERENCES feedback_responses(id)
);
```

#### actions
Follow-up tasks from feedback.

```sql
CREATE TABLE actions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  response_id INTEGER,
  employee_id INTEGER NOT NULL,
  assigned_by INTEGER NOT NULL,
  action_type TEXT,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending',
  due_date DATETIME,
  completed_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (response_id) REFERENCES feedback_responses(id),
  FOREIGN KEY (employee_id) REFERENCES employees(id),
  FOREIGN KEY (assigned_by) REFERENCES employees(id)
);
```

#### notifications
Notification history.

```sql
CREATE TABLE notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  employee_id INTEGER NOT NULL,
  type TEXT NOT NULL,
  channel TEXT NOT NULL,
  title TEXT,
  message TEXT,
  data JSON,
  status TEXT DEFAULT 'pending',
  sent_at DATETIME,
  read_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(id)
);
```

#### pulse_surveys
Quick survey questions.

```sql
CREATE TABLE pulse_surveys (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  question TEXT NOT NULL,
  scale_min INTEGER DEFAULT 1,
  scale_max INTEGER DEFAULT 5,
  labels JSON,
  target_audience TEXT DEFAULT 'all',
  created_by INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME,
  FOREIGN KEY (created_by) REFERENCES employees(id)
);
```

#### pulse_responses
Pulse survey answers.

```sql
CREATE TABLE pulse_responses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  survey_id TEXT NOT NULL,
  employee_id INTEGER NOT NULL,
  response INTEGER NOT NULL,
  comment TEXT,
  submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (survey_id) REFERENCES pulse_surveys(id),
  FOREIGN KEY (employee_id) REFERENCES employees(id),
  UNIQUE(survey_id, employee_id)
);
```

---

## Installation & Deployment

### Prerequisites

- **Node.js** 18.0 or higher
- **npm** 8.0 or higher
- **PostgreSQL** 14+ (production) or SQLite 3+ (development)
- **Git** for version control

**Optional:**
- **Azure AD** subscription (for Teams integration)
- **OpenAI API key** (for advanced AI features)
- **SMTP server** (for email notifications)

### Local Development Setup

#### Step 1: Clone Repository

```bash
git clone https://github.com/your-org/feedback-system.git
cd feedback-system
```

#### Step 2: Install Dependencies

```bash
# Install all dependencies
npm run install:all

# Or install individually
cd backend && npm install
cd ../frontend && npm install
```

#### Step 3: Configure Environment

Create `backend/.env`:

```env
# Server
PORT=3000
NODE_ENV=development

# Database
DB_TYPE=sqlite
DB_PATH=./feedback.db

# JWT
JWT_SECRET=your_development_secret_key_change_in_production

# Optional: Azure AD / Teams (leave blank if not using)
AZURE_TENANT_ID=
AZURE_CLIENT_ID=
AZURE_CLIENT_SECRET=

# Optional: OpenAI (leave blank to use fallback sentiment analysis)
OPENAI_API_KEY=

# Optional: Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=
EMAIL_PASS=

# Application URLs
FRONTEND_URL=http://localhost:3001
BACKEND_URL=http://localhost:3000
```

#### Step 4: Initialize Database

```bash
cd backend
npm run db:migrate
```

This creates all necessary tables.

#### Step 5: Seed Sample Data (Optional)

```bash
# Start the backend first
npm run dev

# In another terminal, seed data
curl -X POST http://localhost:3000/api/employees/seed
curl -X POST http://localhost:3000/api/admin/init-demo
```

This creates:
- 20 sample employees
- Sample collaboration data
- Peer rankings

#### Step 6: Start Development Servers

```bash
# From root directory
npm run dev
```

This starts:
- **Backend**: http://localhost:3000
- **Frontend**: http://localhost:3001

**Or start individually:**

```bash
# Backend only
cd backend && npm run dev

# Frontend only
cd frontend && npm run dev
```

#### Step 7: Access the Application

1. Open http://localhost:3001 in your browser
2. Login with a demo account:
   - Employee: `john.doe@company.com`
   - Manager: `bob.johnson@company.com`

No password required in development mode.

### Production Deployment

#### Step 1: Update Environment Variables

Create `backend/.env.production`:

```env
# Server
PORT=3000
NODE_ENV=production

# Database - PostgreSQL
DB_TYPE=postgresql
DB_HOST=your-database-host.com
DB_PORT=5432
DB_NAME=feedback_system
DB_USER=feedback_user
DB_PASSWORD=secure_password_here
DB_SSL=true

# JWT - Use a strong secret
JWT_SECRET=generate_a_strong_random_secret_here

# Azure AD / Teams
AZURE_TENANT_ID=your_production_tenant_id
AZURE_CLIENT_ID=your_production_client_id
AZURE_CLIENT_SECRET=your_production_client_secret

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Email
EMAIL_HOST=smtp.production.com
EMAIL_PORT=587
EMAIL_USER=noreply@company.com
EMAIL_PASS=secure_email_password
EMAIL_FROM=noreply@company.com

# Application URLs
FRONTEND_URL=https://feedback.company.com
BACKEND_URL=https://api.feedback.company.com

# Security
CORS_ORIGIN=https://feedback.company.com
```

#### Step 2: Build Applications

```bash
# Build backend
cd backend
npm run build

# Build frontend
cd ../frontend
npm run build
```

#### Step 3: Database Migration

For PostgreSQL:

```bash
# Install PostgreSQL client
sudo apt-get install postgresql-client

# Create database
psql -h your-host -U postgres
CREATE DATABASE feedback_system;
CREATE USER feedback_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE feedback_system TO feedback_user;
\q

# Run migrations
cd backend
NODE_ENV=production npm run db:migrate
```

#### Step 4: Deploy Backend

**Option A: PM2 (Recommended)**

```bash
# Install PM2
npm install -g pm2

# Start application
cd backend
pm2 start dist/server.js --name feedback-api

# Auto-restart on reboot
pm2 startup
pm2 save
```

**Option B: Docker**

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --only=production

# Copy built application
COPY dist ./dist

# Expose port
EXPOSE 3000

# Start application
CMD ["node", "dist/server.js"]
```

Build and run:

```bash
docker build -t feedback-backend .
docker run -d -p 3000:3000 --env-file .env.production feedback-backend
```

#### Step 5: Deploy Frontend

**Option A: Static Hosting (Netlify, Vercel)**

```bash
cd frontend
npm run build

# Deploy dist/ folder to your hosting provider
```

**Option B: Nginx**

```nginx
server {
    listen 80;
    server_name feedback.company.com;

    root /var/www/feedback-frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Step 6: SSL/TLS Configuration

Using Let's Encrypt:

```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d feedback.company.com -d api.feedback.company.com

# Auto-renewal
sudo certbot renew --dry-run
```

#### Step 7: Monitoring & Logging

**PM2 Monitoring:**

```bash
pm2 status
pm2 logs feedback-api
pm2 monit
```

**Application Insights (Azure):**

```typescript
// backend/src/server.ts
import { ApplicationInsights } from 'applicationinsights';

if (process.env.NODE_ENV === 'production') {
  ApplicationInsights.setup(process.env.APPINSIGHTS_KEY).start();
}
```

### Docker Compose Deployment

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:14-alpine
    environment:
      POSTGRES_DB: feedback_system
      POSTGRES_USER: feedback_user
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ./backend
    environment:
      NODE_ENV: production
      DB_TYPE: postgresql
      DB_HOST: postgres
      DB_PORT: 5432
      DB_NAME: feedback_system
      DB_USER: feedback_user
      DB_PASSWORD: ${DB_PASSWORD}
      JWT_SECRET: ${JWT_SECRET}
      OPENAI_API_KEY: ${OPENAI_API_KEY}
      AZURE_TENANT_ID: ${AZURE_TENANT_ID}
      AZURE_CLIENT_ID: ${AZURE_CLIENT_ID}
      AZURE_CLIENT_SECRET: ${AZURE_CLIENT_SECRET}
    ports:
      - "3000:3000"
    depends_on:
      - postgres

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  postgres_data:
```

Deploy:

```bash
docker-compose up -d
```

### Security Best Practices

#### 1. Environment Variables
- Never commit `.env` files
- Use secret management (Azure Key Vault, AWS Secrets Manager)
- Rotate secrets regularly

#### 2. Authentication
- Use strong JWT secrets (32+ characters)
- Enable JWT expiration
- Implement refresh tokens for long sessions

#### 3. Database
- Use parameterized queries (already implemented)
- Enable SSL for database connections
- Regular backups

#### 4. API Security
- Enable CORS with specific origins
- Rate limiting
- Input validation
- SQL injection protection (using parameterized queries)

#### 5. HTTPS
- Always use HTTPS in production
- Enable HSTS headers
- Use secure cookies

#### 6. Monitoring
- Log all authentication attempts
- Monitor for anomalies
- Set up alerts for errors

### Backup & Recovery

#### Database Backup

**PostgreSQL:**

```bash
# Backup
pg_dump -h localhost -U feedback_user feedback_system > backup.sql

# Restore
psql -h localhost -U feedback_user feedback_system < backup.sql
```

**Automated Backups:**

```bash
#!/bin/bash
# backup.sh
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -h localhost -U feedback_user feedback_system | gzip > /backups/feedback_$DATE.sql.gz

# Keep only last 30 days
find /backups -name "feedback_*.sql.gz" -mtime +30 -delete
```

Add to crontab:
```bash
0 2 * * * /path/to/backup.sh
```

---

## Configuration

### Environment Variables Reference

#### Server Configuration

```env
# Server port
PORT=3000

# Environment (development | production | test)
NODE_ENV=development

# CORS allowed origins (comma-separated for multiple)
CORS_ORIGIN=http://localhost:3001,https://feedback.company.com
```

#### Database Configuration

**SQLite (Development):**
```env
DB_TYPE=sqlite
DB_PATH=./feedback.db
```

**PostgreSQL (Production):**
```env
DB_TYPE=postgresql
DB_HOST=your-database-host.com
DB_PORT=5432
DB_NAME=feedback_system
DB_USER=feedback_user
DB_PASSWORD=your_secure_password
DB_SSL=true
```

#### Authentication

```env
# JWT secret (use strong random string in production)
JWT_SECRET=your_jwt_secret_min_32_characters

# JWT expiration (default: 7 days)
JWT_EXPIRATION=7d
```

#### Azure AD / Microsoft Teams

```env
# Azure AD tenant ID
AZURE_TENANT_ID=your_tenant_id

# Azure AD application (client) ID
AZURE_CLIENT_ID=your_client_id

# Azure AD client secret
AZURE_CLIENT_SECRET=your_client_secret

# Microsoft Teams bot credentials (if using bot)
MICROSOFT_APP_ID=your_bot_app_id
MICROSOFT_APP_PASSWORD=your_bot_password
```

#### OpenAI Configuration

```env
# OpenAI API key (for advanced sentiment analysis)
OPENAI_API_KEY=sk-your_openai_api_key

# Model to use (gpt-3.5-turbo | gpt-4)
OPENAI_MODEL=gpt-3.5-turbo

# Temperature (0-1, lower = more consistent)
OPENAI_TEMPERATURE=0.3
```

#### Email Configuration

```env
# SMTP host
EMAIL_HOST=smtp.gmail.com

# SMTP port
EMAIL_PORT=587

# Use TLS
EMAIL_SECURE=false

# SMTP username
EMAIL_USER=your_email@company.com

# SMTP password
EMAIL_PASS=your_email_password

# From address
EMAIL_FROM=noreply@company.com
```

#### Application URLs

```env
# Frontend URL (used in emails and notifications)
FRONTEND_URL=http://localhost:3001

# Backend URL (used for webhooks and callbacks)
BACKEND_URL=http://localhost:3000
```

#### Optional Features

```env
# Enable Teams integration
TEAMS_INTEGRATION_ENABLED=true

# Enable email notifications
EMAIL_NOTIFICATIONS_ENABLED=true

# Enable Slack integration
SLACK_INTEGRATION_ENABLED=false
SLACK_BOT_TOKEN=your_slack_bot_token
SLACK_SIGNING_SECRET=your_slack_signing_secret

# Enable AI agents
AI_AGENTS_ENABLED=true

# Reminder frequency (hours)
REMINDER_FREQUENCY=24

# Reminder escalation threshold (hours)
REMINDER_ESCALATION_THRESHOLD=72
```

### Customization Options

#### Feedback Cycle Defaults

Edit `backend/src/services/feedback-assigner.ts`:

```typescript
const DEFAULT_CONFIG = {
  peers_per_employee: 3,
  cycle_duration_days: 14,
  reminder_frequency: 'daily',
  escalation_enabled: true,
  allow_anonymous: false,
};
```

#### Feedback Form Questions

Edit `backend/src/services/structured-prompts.ts` to customize questions based on roles.

#### Notification Templates

Edit `backend/src/services/notification-service.ts` to customize notification messages.

#### Chat Widget Appearance

Customize in frontend:

```typescript
// frontend/src/components/ChatWidget.tsx
const theme = {
  primaryColor: '#0078D4',
  headerColor: '#005A9E',
  fontFamily: 'Segoe UI, sans-serif',
  borderRadius: '12px',
};
```

---

## Usage Guide

### For Employees

#### Logging In

1. Navigate to the application URL
2. Enter your email address
3. Click "Sign In"

#### Providing Feedback

**Method 1: Via Chatbot**

1. Click the chat icon in the bottom-right corner
2. The bot will greet you and present a feedback request
3. Click "Yes, let's start!" to begin
4. Answer questions one by one
5. Review your responses
6. Submit feedback

**Method 2: Via Dashboard**

1. Go to your Employee Dashboard
2. View "Pending Feedback Requests"
3. Click on a request
4. Fill out the structured form
5. Submit feedback

#### Viewing Your Feedback

1. Click "My Feedback" in the navigation
2. View all feedback you've received
3. Filter by date range or ratings
4. See sentiment analysis and themes

#### Tracking Actions

1. View assigned actions on your dashboard
2. Update status as you progress
3. Add notes and completion details

### For Managers

#### Accessing Team Analytics

1. Log in with your manager account
2. Navigate to "Manager Dashboard"
3. View team overview:
   - Average ratings
   - Sentiment distribution
   - Completion rates
   - Recent feedback

#### Identifying Issues

1. Check "Needs Attention" section
2. View employees with:
   - Low ratings
   - Negative sentiment
   - Rating drops
   - Low completion rates

#### Assigning Actions

1. Review team member feedback
2. Click "Assign Action"
3. Select action type:
   - One-on-one meeting
   - Training
   - Mentorship
   - Support
4. Set due date and description
5. Assign to employee

#### Viewing AI Insights

1. Navigate to "AI Agents" dashboard
2. View agent-generated insights:
   - Development recommendations
   - Anomaly alerts
   - Predictive analytics
   - Bias reports

#### Generating Reports

1. Go to Analytics section
2. Select report type:
   - Team summary
   - Individual employee
   - Executive summary
3. Choose date range
4. Export as PDF or CSV

### For Administrators

#### Creating Feedback Cycles

**Via API:**

```bash
curl -X POST http://localhost:3000/api/cycles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Q1 2024 Peer Feedback",
    "type": "peer",
    "start_date": "2024-01-01T00:00:00Z",
    "end_date": "2024-01-14T23:59:59Z",
    "config": {
      "peers_per_employee": 3,
      "auto_assign": true
    }
  }'
```

#### Managing Employees

**Sync from Azure AD:**

```bash
curl -X POST http://localhost:3000/api/admin/sync-employees \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Add Individual Employee:**

```bash
curl -X POST http://localhost:3000/api/employees \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "email": "new.employee@company.com",
    "name": "New Employee",
    "department": "Engineering",
    "role": "Software Engineer",
    "manager_id": 3
  }'
```

#### Monitoring System Health

1. Navigate to "AI Agents" dashboard
2. Check agent status
3. View performance metrics
4. Monitor recent activity

#### Configuring Integrations

**Teams Integration:**
1. Follow [Teams Setup Guide](#microsoft-teams-integration)
2. Test with sample notifications
3. Monitor webhook logs

**Email Notifications:**
1. Configure SMTP settings
2. Test email delivery
3. Customize email templates

---

## Troubleshooting

### Common Issues

#### Backend Won't Start

**Issue:** `Error: listen EADDRINUSE :::3000`

**Solution:** Port 3000 is already in use.
```bash
# Find and kill process
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

**Issue:** `Error: Cannot find module`

**Solution:** Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

#### Database Issues

**Issue:** `Error: SQLITE_CANTOPEN`

**Solution:** Database file doesn't exist
```bash
cd backend
npm run db:migrate
```

**Issue:** `Error: relation "employees" does not exist`

**Solution:** Run migrations
```bash
cd backend
npm run db:migrate
```

#### Frontend Issues

**Issue:** Cannot connect to backend

**Solution:** Check proxy configuration in `vite.config.ts`:
```typescript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
});
```

**Issue:** White screen / blank page

**Solution:** Check browser console for errors, rebuild:
```bash
cd frontend
rm -rf dist node_modules
npm install
npm run build
```

#### Teams Integration Issues

**Issue:** "AADSTS700016: Application not found"

**Solution:**
- Verify Application (client) ID is correct
- Ensure app is registered in correct tenant
- Check environment variables

**Issue:** "AADSTS7000215: Invalid client secret"

**Solution:**
- Client secret may have expired
- Generate new secret in Azure portal
- Update `.env` file

**Issue:** No collaboration data appearing

**Solution:**
- Verify Graph API permissions are granted
- Check admin consent is given
- Wait 5-10 minutes after granting consent
- Check API call logs

#### OpenAI API Issues

**Issue:** "OpenAI API error: Invalid API key"

**Solution:**
- Verify API key is correct
- Check for extra spaces or quotes
- System will fallback to keyword-based analysis

**Issue:** Rate limit exceeded

**Solution:**
- Reduce analysis frequency
- Upgrade OpenAI plan
- System automatically uses fallback

### Debugging Tips

#### Enable Debug Logging

```env
# backend/.env
DEBUG=true
LOG_LEVEL=debug
```

#### Check Backend Logs

```bash
cd backend
npm run dev

# Or with PM2
pm2 logs feedback-api
```

#### Check Database

```bash
# SQLite
sqlite3 backend/feedback.db
.tables
.schema employees
SELECT * FROM employees;

# PostgreSQL
psql -h localhost -U feedback_user feedback_system
\dt
\d employees
SELECT * FROM employees;
```

#### Test API Endpoints

```bash
# Health check
curl http://localhost:3000/health

# Get employees
curl http://localhost:3000/api/employees

# Test authentication
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john.doe@company.com"}'
```

### Getting Help

#### Documentation
- [README.md](README.md) - Main documentation
- [QUICKSTART.md](QUICKSTART.md) - Quick start guide
- [TEAMS_SETUP.md](TEAMS_SETUP.md) - Teams integration
- [CHATBOT_INTEGRATION.md](CHATBOT_INTEGRATION.md) - Chatbot details

#### Community
- GitHub Issues: Report bugs and feature requests
- Discussions: Ask questions and share ideas

#### Support Contacts
- Technical Issues: tech-support@company.com
- Business Questions: feedback-admin@company.com
- Security Issues: security@company.com

---

## Appendix

### System Requirements

**Minimum:**
- 2 CPU cores
- 4 GB RAM
- 10 GB storage
- Node.js 18+

**Recommended:**
- 4 CPU cores
- 8 GB RAM
- 50 GB storage
- Node.js 20+

### Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### License

MIT License - See LICENSE file for details

### Credits

Built with:
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Microsoft Graph SDK](https://github.com/microsoftgraph/msgraph-sdk-javascript)
- [OpenAI API](https://platform.openai.com/)

---

**Last Updated:** January 2024  
**Version:** 1.0.0  
**Documentation Version:** 1.0

For the latest updates, visit the [GitHub repository](https://github.com/your-org/feedback-system).

