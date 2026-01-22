# Microsoft Teams Integration Setup Guide

This guide walks you through setting up the Feedback System to integrate with Microsoft Teams.

## Prerequisites

- Azure AD tenant with admin access
- Microsoft 365 subscription with Teams
- Feedback System backend deployed and accessible

## Step 1: Register Application in Azure AD

1. **Navigate to Azure Portal:**
   - Go to https://portal.azure.com
   - Sign in with your admin account

2. **Create App Registration:**
   - Navigate to: Azure Active Directory → App registrations
   - Click "New registration"
   - Fill in details:
     - Name: `Feedback System`
     - Supported account types: `Accounts in this organizational directory only`
     - Redirect URI: Leave blank for now
   - Click "Register"

3. **Note Important IDs:**
   - Copy the **Application (client) ID**
   - Copy the **Directory (tenant) ID**
   - Save these for later

4. **Create Client Secret:**
   - Go to: Certificates & secrets
   - Click "New client secret"
   - Description: `Feedback System Secret`
   - Expires: Choose appropriate duration (24 months recommended)
   - Click "Add"
   - **IMPORTANT**: Copy the secret VALUE immediately (you won't see it again)

## Step 2: Configure API Permissions

1. **Add Microsoft Graph Permissions:**
   - Go to: API permissions
   - Click "Add a permission"
   - Select "Microsoft Graph"
   - Select "Application permissions"

2. **Required Permissions:**

   Add the following permissions:

   **User Data:**
   - `User.Read.All` - Read all users' full profiles
   - `User.ReadBasic.All` - Read all users' basic profiles

   **Calendar Data (for meeting collaboration):**
   - `Calendars.Read` - Read calendars in all mailboxes
   - `Calendars.ReadWrite` - Read and write calendars in all mailboxes

   **Chat Data (for chat collaboration):**
   - `Chat.Read.All` - Read all chat messages
   - `ChatMessage.Read.All` - Read all chat messages

   **Files Data (for file collaboration):**
   - `Files.Read.All` - Read files in all site collections
   - `Sites.Read.All` - Read items in all site collections

   **Teams Data:**
   - `Team.ReadBasic.All` - Read the names and descriptions of teams
   - `TeamMember.Read.All` - Read the members of teams

3. **Grant Admin Consent:**
   - Click "Grant admin consent for [Your Organization]"
   - Confirm the action
   - Verify all permissions show "Granted"

## Step 3: Configure Backend Environment

1. **Update .env file:**

```env
# Azure AD Configuration
AZURE_TENANT_ID=your_tenant_id_here
AZURE_CLIENT_ID=your_client_id_here
AZURE_CLIENT_SECRET=your_client_secret_here

# Microsoft Teams Bot (if using bot)
MICROSOFT_APP_ID=your_bot_app_id
MICROSOFT_APP_PASSWORD=your_bot_password

# Application URLs
FRONTEND_URL=https://your-frontend-url.com
BACKEND_URL=https://your-backend-url.com
```

2. **Restart Backend:**
```bash
npm run start
```

## Step 4: Test Graph API Connection

1. **Test Authentication:**
```bash
curl -X POST http://localhost:3000/api/admin/test-graph-auth
```

2. **Test User Sync:**
```bash
curl -X POST http://localhost:3000/api/admin/sync-employees
```

Expected response:
```json
{
  "success": true,
  "employeesSynced": 50,
  "message": "Employees synced successfully"
}
```

## Step 5: Create Teams App (Optional)

For full Teams integration with bot and tabs:

1. **Install Teams Toolkit:**
```bash
npm install -g @microsoft/teamsfx-cli
```

2. **Create Teams App Manifest:**

Create `teams-app/manifest.json`:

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
  "configurableTabs": [
    {
      "configurationUrl": "https://your-backend-url.com/teams/config",
      "canUpdateConfiguration": true,
      "scopes": ["team", "groupchat"]
    }
  ],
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
      "scopes": ["personal", "team", "groupchat"],
      "commandLists": [
        {
          "scopes": ["personal", "team", "groupchat"],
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
  "permissions": [
    "identity",
    "messageTeamMembers"
  ],
  "validDomains": [
    "your-backend-url.com",
    "your-frontend-url.com"
  ]
}
```

3. **Upload to Teams:**
   - Go to Teams Admin Center
   - Navigate to: Teams apps → Manage apps
   - Click "Upload"
   - Upload the manifest.json and icon files as a .zip

## Step 6: Configure Adaptive Cards

Adaptive cards are automatically sent for:
- New feedback requests
- Feedback received notifications
- Reminders
- Weekly digests

Test sending an adaptive card:

```bash
curl -X POST http://localhost:3000/api/admin/test-adaptive-card \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user@company.com",
    "type": "feedback_request"
  }'
```

## Step 7: Schedule Data Sync

Set up automated collaboration data sync:

1. **Create Azure Function (recommended):**
```javascript
// Azure Function - TimerTrigger
module.exports = async function (context, myTimer) {
    const axios = require('axios');
    
    await axios.post('https://your-backend-url.com/api/admin/sync-collaboration-data', {
        headers: {
            'Authorization': 'Bearer YOUR_ADMIN_TOKEN'
        }
    });
    
    context.log('Collaboration data synced');
};
```

2. **Or use cron job:**
```bash
# Add to crontab (runs daily at 2 AM)
0 2 * * * curl -X POST https://your-backend-url.com/api/admin/sync-collaboration-data
```

## Step 8: User Authentication with Azure AD

For SSO with Azure AD:

1. **Update App Registration:**
   - Go to: Authentication
   - Add platform: "Single-page application"
   - Redirect URIs: `https://your-frontend-url.com/auth/callback`
   - Enable: ID tokens, Access tokens

2. **Update Frontend:**

Install MSAL:
```bash
cd frontend
npm install @azure/msal-browser @azure/msal-react
```

Configure MSAL:
```typescript
// src/config/authConfig.ts
export const msalConfig = {
  auth: {
    clientId: "YOUR_CLIENT_ID",
    authority: "https://login.microsoftonline.com/YOUR_TENANT_ID",
    redirectUri: "https://your-frontend-url.com/auth/callback"
  }
};
```

## Troubleshooting

### Permission Issues

**Error: "Insufficient privileges to complete the operation"**
- Ensure admin consent is granted for all permissions
- Wait 5-10 minutes after granting consent
- Clear token cache and retry

### Authentication Failures

**Error: "AADSTS700016: Application not found"**
- Verify client ID is correct
- Ensure app registration is in the correct tenant

**Error: "AADSTS7000215: Invalid client secret"**
- Client secret may have expired
- Generate new secret and update .env

### Data Sync Issues

**No collaboration data appearing:**
- Verify permissions are granted
- Check that users have Teams activity
- Review API call logs for errors
- Ensure date ranges are correct

### Adaptive Cards Not Sending

**Cards not appearing in Teams:**
- Verify bot is installed in Teams
- Check bot app ID and password
- Ensure user IDs are correct
- Review notification service logs

## Security Best Practices

1. **Secrets Management:**
   - Never commit secrets to version control
   - Use Azure Key Vault for production
   - Rotate secrets regularly

2. **Permissions:**
   - Only request necessary permissions
   - Document why each permission is needed
   - Review permissions quarterly

3. **Data Protection:**
   - Encrypt data at rest and in transit
   - Implement data retention policies
   - Comply with GDPR/privacy regulations

4. **Access Control:**
   - Implement role-based access control
   - Audit access logs regularly
   - Use conditional access policies

## Monitoring

Set up monitoring for:
- API call success/failure rates
- Token expiration warnings
- Data sync job status
- User authentication events

Recommended tools:
- Azure Application Insights
- Azure Monitor
- Custom logging dashboard

## Support

For Teams integration issues:
- Microsoft Teams Developer Documentation: https://docs.microsoft.com/teams
- Microsoft Graph Documentation: https://docs.microsoft.com/graph
- Azure AD Documentation: https://docs.microsoft.com/azure/active-directory

## Next Steps

After successful integration:
1. Train users on the system
2. Create feedback cycles
3. Monitor adoption metrics
4. Gather user feedback
5. Iterate and improve

## Appendix: API Endpoints for Teams Integration

```
POST /api/teams/webhook          - Receive Teams events
POST /api/teams/sync-users       - Sync users from Azure AD
POST /api/teams/sync-collaboration - Sync collaboration data
POST /api/teams/send-card        - Send adaptive card
GET  /api/teams/user/:id         - Get user from Teams
```

