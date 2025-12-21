import { useState } from "react";
import { Copy, Check, Key, Shield, Users, Code, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

const VibeOSDocs = () => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const baseUrl = "https://jyvlskijcaluiprmuqvs.supabase.co/functions/v1";

  const aiEditorPrompt = `# Vibe OS API Integration Guide

You are integrating with Vibe OS, a shared identity and authentication platform. Here's everything you need to know:

## Base URL
${baseUrl}

## Authentication Flow

### Step 1: Get an API Key
Contact the Vibe OS admin to register your app and receive:
- \`api_key\`: Your secret API key (keep this secure, never expose in frontend code)
- \`app_id\`: Your registered application ID

### Step 2: Token Exchange (for user authentication)
Exchange user credentials for an access token:

\`\`\`typescript
const response = await fetch("${baseUrl}/api-token-exchange", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "YOUR_API_KEY"
  },
  body: JSON.stringify({
    email: "user@example.com",
    password: "user_password"
  })
});

const { access_token, expires_at, user } = await response.json();
\`\`\`

### Step 3: Fetch User Profile
Use the access token to get user data:

\`\`\`typescript
const response = await fetch("${baseUrl}/api-user-profile", {
  method: "GET",
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "x-access-token": "USER_ACCESS_TOKEN"
  }
});

const { user, communities } = await response.json();
\`\`\`

## Available Scopes
- \`read:profile\` - Read the authenticated user's profile
- \`read:users\` - Read any user's profile (admin)
- \`write:profile\` - Update user profiles
- \`read:communities\` - Access community data
- \`auth:login\` - Exchange credentials for tokens

## User Data Structure
\`\`\`typescript
interface User {
  id: string;
  name: string | null;
  email: string | null;
  bio: string | null;
  avatar_url: string | null;
  telegram_username: string | null;
  twitter_handle: string | null;
  interests_skills: string[] | null;
  vibecoin_balance: number;
}

interface Community {
  id: string;
  name: string;
  role: string; // 'admin' | 'member'
  joined_at: string;
}
\`\`\`

## Error Handling
All endpoints return consistent error responses:
\`\`\`json
{
  "error": "Error message here"
}
\`\`\`

Common HTTP status codes:
- 400: Bad request (missing parameters)
- 401: Unauthorized (invalid/missing API key or token)
- 403: Forbidden (insufficient scopes)
- 404: Resource not found
- 500: Server error

## Implementation Example (React)
\`\`\`typescript
// lib/vibe-os.ts
const VIBE_OS_API_KEY = process.env.VIBE_OS_API_KEY; // Keep in backend!
const VIBE_OS_BASE_URL = "${baseUrl}";

export async function authenticateUser(email: string, password: string) {
  const res = await fetch(\`\${VIBE_OS_BASE_URL}/api-token-exchange\`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": VIBE_OS_API_KEY!
    },
    body: JSON.stringify({ email, password })
  });
  
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Authentication failed");
  }
  
  return res.json();
}

export async function getUserProfile(accessToken: string) {
  const res = await fetch(\`\${VIBE_OS_BASE_URL}/api-user-profile\`, {
    headers: {
      "x-api-key": VIBE_OS_API_KEY!,
      "x-access-token": accessToken
    }
  });
  
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Failed to fetch profile");
  }
  
  return res.json();
}
\`\`\`

## Security Best Practices
1. **Never expose your API key in frontend code** - always call Vibe OS from your backend
2. **Store access tokens securely** - use httpOnly cookies or secure storage
3. **Handle token expiration** - tokens expire after 24 hours by default
4. **Validate scopes** - ensure your API key has the required scopes for your use case
`;

  const quickStartPrompt = `# Quick Start: Vibe OS Integration

Add Vibe OS authentication to your app in 3 steps:

## 1. Store your API key securely
Add to your environment variables:
\`\`\`
VIBE_OS_API_KEY=your_api_key_here
\`\`\`

## 2. Create an auth endpoint (Edge Function or API route)
\`\`\`typescript
// POST /api/auth/login
export async function POST(req: Request) {
  const { email, password } = await req.json();
  
  const response = await fetch("${baseUrl}/api-token-exchange", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.VIBE_OS_API_KEY!
    },
    body: JSON.stringify({ email, password })
  });
  
  return response;
}
\`\`\`

## 3. Use in your frontend
\`\`\`typescript
const login = async (email: string, password: string) => {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  const { access_token, user } = await res.json();
  // Store token and user data
};
\`\`\`

That's it! Your users can now authenticate with their Vibe OS accounts.`;

  const CopyButton = ({ text, section }: { text: string; section: string }) => (
    <Button
      variant="outline"
      size="sm"
      onClick={() => copyToClipboard(text, section)}
      className="gap-2"
    >
      {copiedSection === section ? (
        <>
          <Check className="h-4 w-4" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          Copy Prompt
        </>
      )}
    </Button>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Vibe OS</h1>
          <p className="text-xl text-muted-foreground">
            Shared Identity & Authentication Platform
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <Card>
            <CardHeader className="pb-2">
              <Key className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">API Keys</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Secure key-based authentication for your apps
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">9,000+ Users</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Shared user base across all Vibe communities
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Scoped Access</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Fine-grained permissions with customizable scopes
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* API Endpoints */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              API Endpoints
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <code className="text-sm font-mono">POST /api-token-exchange</code>
                  <p className="text-sm text-muted-foreground mt-1">
                    Exchange user credentials for an access token
                  </p>
                </div>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">auth:login</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <code className="text-sm font-mono">GET /api-user-profile</code>
                  <p className="text-sm text-muted-foreground mt-1">
                    Fetch user profile and community memberships
                  </p>
                </div>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">read:profile</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <code className="text-sm font-mono">POST /api-verify-key</code>
                  <p className="text-sm text-muted-foreground mt-1">
                    Verify an API key is valid
                  </p>
                </div>
                <span className="text-xs bg-muted-foreground/20 text-muted-foreground px-2 py-1 rounded">no scope</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <code className="text-sm font-mono">POST /api-create-key</code>
                  <p className="text-sm text-muted-foreground mt-1">
                    Generate a new API key (authenticated)
                  </p>
                </div>
                <span className="text-xs bg-muted-foreground/20 text-muted-foreground px-2 py-1 rounded">auth required</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Prompts */}
        <Card>
          <CardHeader>
            <CardTitle>AI Editor Prompts</CardTitle>
            <CardDescription>
              Copy these prompts to quickly integrate Vibe OS in any project
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="full" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="full">Full Documentation</TabsTrigger>
                <TabsTrigger value="quick">Quick Start</TabsTrigger>
              </TabsList>
              
              <TabsContent value="full" className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Complete integration guide with all endpoints, types, and examples
                  </p>
                  <CopyButton text={aiEditorPrompt} section="full" />
                </div>
                <div className="bg-muted p-4 rounded-lg max-h-64 overflow-y-auto">
                  <pre className="text-xs whitespace-pre-wrap font-mono">
                    {aiEditorPrompt.slice(0, 800)}...
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="quick" className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Minimal 3-step integration for fast setup
                  </p>
                  <CopyButton text={quickStartPrompt} section="quick" />
                </div>
                <div className="bg-muted p-4 rounded-lg max-h-64 overflow-y-auto">
                  <pre className="text-xs whitespace-pre-wrap font-mono">
                    {quickStartPrompt}
                  </pre>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Get Started */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Need an API key? Contact the Vibe OS admin to register your app.
          </p>
          <Button asChild>
            <a href="mailto:support@vibeos.dev" className="gap-2">
              Request API Access
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VibeOSDocs;
