# Feedback System Policy

## 📋 One Peer Per Session Policy

### Overview
The feedback system is designed to provide **focused, high-quality feedback** by limiting each session to **one peer only**. This approach ensures:

- ✅ **Better quality feedback** - Users can focus deeply on one person
- ✅ **Reduced cognitive load** - Not overwhelming with multiple requests
- ✅ **Higher completion rates** - Shorter, manageable sessions
- ✅ **Consistent cadence** - Regular bi-weekly touchpoints

---

## 🔄 How It Works

### Bi-Weekly Feedback Cycle

**Every 2 weeks**, employees receive a notification to provide feedback for **one peer**.

```
Week 1-2: Feedback for Peer A
Week 3-4: Feedback for Peer B
Week 5-6: Feedback for Peer C
```

### Session Flow

1. **Notification**: Employee receives a chat notification
2. **Single Peer**: System shows feedback request for ONE peer only
3. **Completion**: After submitting, session ends
4. **Next Cycle**: System schedules next feedback session in 2 weeks

---

## 💬 Chat Experience

### Initial Message
```
Hi John! 👋

It's time for your bi-weekly feedback session! 📅

I'd like to get your feedback on **Bob Johnson** (Tech Lead).

You've been working with them recently, and your insights would be 
valuable for their growth and development.

This will take about 5-10 minutes. Ready to start?
```

### Completion Message
```
✅ Feedback Submitted Successfully!

Thank you for taking the time to provide thoughtful feedback for Bob Johnson. 
Your insights will help them grow! 🌱

You're all set! We'll reach out again in 2 weeks for your next feedback 
session. 📅
```

---

## 🎯 Benefits

### For Employees
- **5-10 minutes** per session (not overwhelming)
- **Focused attention** on one person
- **Predictable schedule** - every 2 weeks
- **No decision fatigue** - system picks the peer

### For Managers
- **Consistent feedback flow** - regular cadence
- **Higher quality** - focused responses
- **Better completion rates** - manageable workload
- **Distributed over time** - not all at once

### For the Organization
- **Continuous feedback culture** - regular touchpoints
- **Scalable** - works with any team size
- **Sustainable** - doesn't burn out employees
- **Data-driven** - consistent feedback intervals

---

## 🔧 Technical Implementation

### Backend Logic

**File**: `backend/src/routes/chatbot.routes.ts`

```typescript
// Only show the first pending request (one peer per session policy)
const nextRequest = pendingRequests[0];

// After completion, no "continue" option
responseMessage = `✅ Feedback Submitted Successfully!
You're all set! We'll reach out again in 2 weeks...`;
```

### Frontend Display

**File**: `frontend/src/pages/EmployeeDashboard.tsx`

- Shows **only the next peer** to provide feedback for
- Displays note: "We'll reach out for your next feedback session in 2 weeks"
- No list of multiple pending requests

---

## 📊 Scheduling

### Automatic Assignment

The system uses the **Peer Ranker** service to:

1. **Analyze collaboration** - Who works together most
2. **Prioritize peers** - Based on communication frequency
3. **Schedule requests** - Distribute over time
4. **Avoid overload** - One peer per 2-week cycle

### Feedback Cycles

Managed by the **Feedback Assigner** service:

```typescript
// Creates feedback cycles (e.g., "Q1 2024 Feedback")
// Assigns requests based on peer ranking
// Ensures even distribution over the cycle period
```

---

## 🎨 User Experience

### Dashboard View

**When you have pending feedback:**
```
┌─────────────────────────────────────┐
│  Time for your bi-weekly feedback   │
│  session! 📅                         │
│                                     │
│  Your next feedback session:        │
│  • Bob Johnson (Tech Lead)          │
│                                     │
│  📌 Note: We'll reach out for your  │
│  next feedback session in 2 weeks   │
│                                     │
│  [Start Feedback Chat]              │
└─────────────────────────────────────┘
```

**When you're all caught up:**
```
┌─────────────────────────────────────┐
│  All caught up! 🎉                  │
│                                     │
│  No pending feedback requests.      │
│  Great job!                         │
└─────────────────────────────────────┘
```

---

## 🔮 Future Enhancements

### Potential Improvements

1. **Smart Scheduling**
   - AI-powered optimal timing
   - Avoid busy periods (end of sprint, etc.)
   - Respect user preferences

2. **Reminders**
   - Email notifications
   - Slack/Teams integration
   - Calendar invites

3. **Analytics**
   - Track completion rates
   - Measure feedback quality
   - Identify engagement patterns

4. **Flexibility**
   - Allow users to skip (with reason)
   - Reschedule option
   - Emergency feedback requests

---

## 📝 Configuration

### Adjusting the Cycle Duration

To change from 2 weeks to a different interval:

**File**: `backend/src/services/feedback-assigner.ts`

```typescript
// Update the cycle duration
const FEEDBACK_CYCLE_WEEKS = 2; // Change this value
```

### Changing Session Limits

To allow multiple peers per session (not recommended):

**File**: `backend/src/routes/chatbot.routes.ts`

```typescript
// Remove the one-peer limit
// Add back the "continue" logic after completion
```

---

## ✅ Best Practices

### For Employees
- ✅ Set aside 10 minutes every 2 weeks
- ✅ Provide thoughtful, specific feedback
- ✅ Complete sessions promptly
- ✅ Be honest and constructive

### For Managers
- ✅ Review feedback regularly
- ✅ Act on insights
- ✅ Encourage participation
- ✅ Share feedback trends with team

### For Administrators
- ✅ Monitor completion rates
- ✅ Adjust cycle duration if needed
- ✅ Ensure peer rankings are accurate
- ✅ Communicate the policy clearly

---

## 🎯 Success Metrics

Track these KPIs:

- **Completion Rate**: % of feedback requests completed
- **Time to Complete**: Average time per session
- **Quality Score**: Sentiment analysis of feedback
- **Engagement**: % of employees participating regularly
- **Timeliness**: % completed within 2-week window

---

## 📞 Support

For questions about the feedback policy:
- Contact your manager
- Reach out to HR
- Submit a ticket to IT Support

For technical issues:
- Check the logs in `backend/logs/`
- Review the API documentation
- Contact the development team

