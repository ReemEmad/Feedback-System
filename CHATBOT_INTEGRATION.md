# Feedback Chatbot Integration Guide

## Overview

The Feedback System now includes an AI-powered chatbot that proactively engages employees to provide feedback. Instead of navigating dashboards, employees interact with a conversational interface that guides them through the feedback process.

## Key Features

✅ **Proactive Engagement**: Chatbot reaches out when feedback is needed  
✅ **Conversational Flow**: Natural, guided conversation  
✅ **Role-Based Questions**: Questions adapt to the relationship between provider and receiver  
✅ **Embeddable Widget**: Can be integrated into any platform  
✅ **Multi-Platform Support**: Works with Teams, Slack, custom platforms  
✅ **Smart Prioritization**: Handles multiple pending requests intelligently  

## Architecture

```
┌─────────────────────────────────────────┐
│   Company Platform (Teams/Slack/Web)   │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │     Feedback Chat Widget         │  │
│  │  (Embedded or Native Bot)        │  │
│  └──────────────────────────────────┘  │
└──────────────┬──────────────────────────┘
               │
               │ REST API / Webhook
               │
┌──────────────▼──────────────────────────┐
│      Feedback System Backend            │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │   Chatbot Conversation Engine      │ │
│  │   - Session Management             │ │
│  │   - State Machine                  │ │
│  │   - Role-Based Questions           │ │
│  │   - Response Validation            │ │
│  └────────────────────────────────────┘ │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │   Collaboration Tracker            │ │
│  │   (Ranks peers by interaction)     │ │
│  └────────────────────────────────────┘ │
└──────────────────────────────────────────┘
```

## Integration Options

### Option 1: Embedded Web Widget (Recommended for Web Apps)

Add the chat widget to any web application:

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
    autoOpen: false // Set to true to open automatically
  });
</script>
```

### Option 2: Microsoft Teams Bot

The system includes a webhook endpoint for Teams integration:

```typescript
// Teams Bot Handler
POST /api/chatbot/webhook
{
  "platform": "teams",
  "userId": "azure-ad-user-id",
  "message": "user message",
  "action": "button_action"
}
```

**Teams Adaptive Card Example:**

```json
{
  "type": "AdaptiveCard",
  "body": [
    {
      "type": "TextBlock",
      "text": "Hi! You have pending feedback requests.",
      "weight": "Bolder",
      "size": "Large"
    },
    {
      "type": "TextBlock",
      "text": "Would you like to provide feedback for Sarah Williams (Backend Developer)?"
    }
  ],
  "actions": [
    {
      "type": "Action.Submit",
      "title": "Start Feedback",
      "data": { "action": "start_feedback" }
    }
  ]
}
```

### Option 3: Slack Integration

```javascript
// Slack Bot Handler
const { WebClient } = require('@slack/web-api');

app.message('feedback', async ({ message, say }) => {
  const response = await fetch('http://your-api/chatbot/sessions/init', {
    method: 'POST',
    body: JSON.stringify({ employeeId: message.user })
  });
  
  const data = await response.json();
  
  await say({
    blocks: [
      {
        type: "section",
        text: { type: "mrkdwn", text: data.message }
      },
      {
        type: "actions",
        elements: data.actions.map(action => ({
          type: "button",
          text: { type: "plain_text", text: action.label },
          action_id: action.action
        }))
      }
    ]
  });
});
```

### Option 4: Custom Platform via REST API

Use the REST API directly for custom integrations:

## API Endpoints

### 1. Initialize Chat Session

```http
POST /api/chatbot/sessions/init
Content-Type: application/json

{
  "employeeId": 123
}
```

**Response:**

```json
{
  "hasRequests": true,
  "sessionId": "chat_1234567890_123",
  "state": "greeting",
  "message": "Hi John! I'd like to get your feedback on Sarah Williams...",
  "request": {
    "id": 456,
    "requesterName": "Sarah Williams",
    "requesterRole": "Backend Developer",
    "requesterDepartment": "Engineering",
    "dueDate": "2024-12-31T23:59:59Z"
  },
  "questions": [...],
  "totalPending": 3,
  "actions": [
    { "type": "button", "label": "Yes, let's start!", "action": "start_feedback" },
    { "type": "button", "label": "Remind me later", "action": "remind_later" }
  ]
}
```

### 2. Send Message/Action

```http
POST /api/chatbot/sessions/:sessionId/message
Content-Type: application/json

{
  "action": "start_feedback"
}
```

**Or send a text response:**

```json
{
  "questionId": "strengths",
  "value": "Sarah is an excellent developer who writes clean, maintainable code..."
}
```

**Response:**

```json
{
  "sessionId": "chat_1234567890_123",
  "state": "collecting",
  "message": "Great! Let's begin.\n\nQuestion 1 of 6:\n\nTechnical Strengths & Code Quality...",
  "question": {
    "id": "strengths",
    "title": "Technical Strengths & Code Quality",
    "description": "Identify specific strengths...",
    "placeholder": "Example: ...",
    "required": true
  },
  "actions": [],
  "isComplete": false,
  "context": {
    "currentQuestionIndex": 0,
    "totalQuestions": 6,
    "requesterName": "Sarah Williams"
  }
}
```

### 3. Get Active Session

```http
GET /api/chatbot/sessions/active/:employeeId
```

### 4. Webhook Endpoint

```http
POST /api/chatbot/webhook
Content-Type: application/json

{
  "platform": "teams|slack|custom",
  "userId": "user-identifier",
  "message": "optional message",
  "action": "optional action"
}
```

## Conversation Flow

```
1. GREETING
   ↓
   User clicks "Yes, let's start!"
   ↓
2. COLLECTING (Question 1)
   ↓
   User provides answer
   ↓
3. COLLECTING (Question 2)
   ↓
   ... (continues for all questions)
   ↓
4. REVIEW
   ↓
   Shows summary, user clicks "Submit"
   ↓
5. COMPLETED
   ↓
   Offers next request or closes
```

## State Machine

```typescript
type ChatState = 
  | 'greeting'       // Initial welcome
  | 'collecting'     // Collecting answers
  | 'review'         // Review before submit
  | 'completed'      // Feedback submitted
  | 'snoozed';       // User postponed
```

## Example: Complete Integration

```typescript
// Initialize chat for employee
const initChat = async (employeeId: number) => {
  const response = await fetch('http://api/chatbot/sessions/init', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ employeeId })
  });
  
  const data = await response.json();
  
  if (!data.hasRequests) {
    console.log('No pending requests');
    return;
  }
  
  // Display message and actions
  displayMessage(data.message);
  displayActions(data.actions);
  
  return data.sessionId;
};

// Handle user action
const handleAction = async (sessionId: string, action: string) => {
  const response = await fetch(`http://api/chatbot/sessions/${sessionId}/message`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action })
  });
  
  const data = await response.json();
  
  displayMessage(data.message);
  
  if (data.question) {
    displayQuestion(data.question);
  }
  
  if (data.actions) {
    displayActions(data.actions);
  }
  
  return data;
};

// Handle text response
const handleResponse = async (sessionId: string, questionId: string, value: string) => {
  const response = await fetch(`http://api/chatbot/sessions/${sessionId}/message`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ questionId, value })
  });
  
  const data = await response.json();
  
  displayMessage(data.message);
  
  if (data.question) {
    displayQuestion(data.question);
  } else if (data.actions) {
    displayActions(data.actions);
  }
  
  return data;
};
```

## Triggering Feedback Requests

The system automatically triggers feedback requests based on:

1. **Feedback Cycles**: When a new cycle is created
2. **Collaboration Data**: System ranks peers by interaction frequency
3. **Scheduled Reminders**: Automated reminders for pending requests

### Proactive Notifications

```typescript
// When a feedback cycle is created
POST /api/cycles
{
  "name": "Q1 2024 Feedback",
  "type": "peer",
  "config": {
    "peers_per_employee": 3,
    "auto_assign": true
  }
}

// System automatically:
// 1. Ranks peers by collaboration
// 2. Assigns feedback requests
// 3. Can trigger chatbot notifications
```

## Customization

### Custom Branding

```css
/* Override chat widget styles */
.chat-widget-header {
  background: linear-gradient(135deg, #your-color 0%, #your-color-2 100%);
}

.chat-message.user .chat-message-content {
  background: #your-brand-color;
}
```

### Custom Questions

Questions are automatically generated based on roles, but you can customize the logic in:

```typescript
// backend/src/services/structured-prompts.ts
getRoleBasedQuestions(providerRole, requesterRole, ...)
```

## Security

- All API endpoints should be authenticated
- Use JWT tokens or OAuth
- Validate employee IDs
- Rate limit the webhook endpoint
- Sanitize user inputs

## Monitoring

Track chatbot metrics:

```sql
-- Session completion rate
SELECT 
  state,
  COUNT(*) as count
FROM chat_sessions
GROUP BY state;

-- Average time to complete
SELECT 
  AVG(JULIANDAY(updated_at) - JULIANDAY(created_at)) * 24 * 60 as avg_minutes
FROM chat_sessions
WHERE state = 'completed';
```

## Best Practices

1. **Keep it conversational**: Use friendly, natural language
2. **Show progress**: Display "Question X of Y"
3. **Provide examples**: Help users understand what to write
4. **Allow postponing**: Don't force immediate completion
5. **Celebrate completion**: Positive reinforcement
6. **Handle errors gracefully**: Clear error messages

## Support

For issues or questions:
- API Documentation: `/api/docs`
- GitHub Issues: [your-repo]
- Email: support@your-company.com

---

**Ready to integrate?** Start with the embedded widget for the quickest setup!

