'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, ExternalLink, Copy, Database, Shield, Users } from 'lucide-react'
import Link from 'next/link'

export default function FirebaseSetupPage() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="min-h-screen p-4 bg-canvas">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Firebase Backend Setup</h1>
          <p className="text-muted-foreground">Set up real user authentication and data persistence</p>
        </div>

        {/* Quick Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              What Firebase Adds to Fixr
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-blue-500 mt-0.5" />
                <div>
                  <h4 className="font-semibold">Authentication</h4>
                  <p className="text-sm text-muted-foreground">Email, Google, phone login for users and trades</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Database className="h-5 w-5 text-green-500 mt-0.5" />
                <div>
                  <h4 className="font-semibold">Real-time Database</h4>
                  <p className="text-sm text-muted-foreground">Job posts, user profiles, chat history</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="h-5 w-5 text-purple-500 mt-0.5" />
                <div>
                  <h4 className="font-semibold">User Management</h4>
                  <p className="text-sm text-muted-foreground">Homeowner & tradesperson profiles</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step-by-step Setup */}
        <Card>
          <CardHeader>
            <CardTitle>Step-by-Step Setup Guide</CardTitle>
            <CardDescription>
              Follow these steps to set up Firebase for your Fixr installation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Step 1 */}
            <div className="border-l-4 border-primary pl-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">Step 1</Badge>
                <h3 className="font-semibold">Create Firebase Project</h3>
              </div>
              <ol className="list-decimal list-inside space-y-1 text-sm mb-3">
                <li>Go to <a href="https://console.firebase.google.com" target="_blank" className="text-blue-600 hover:underline">Firebase Console</a></li>
                <li>Click "Create a project"</li>
                <li>Enter project name: <code className="bg-gray-100 px-1 rounded">fixr-your-name</code></li>
                <li>Enable Google Analytics (optional)</li>
                <li>Click "Create project"</li>
              </ol>
              <Button variant="outline" size="sm" asChild>
                <a href="https://console.firebase.google.com" target="_blank">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open Firebase Console
                </a>
              </Button>
            </div>

            {/* Step 2 */}
            <div className="border-l-4 border-primary pl-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">Step 2</Badge>
                <h3 className="font-semibold">Set up Authentication</h3>
              </div>
              <ol className="list-decimal list-inside space-y-1 text-sm mb-3">
                <li>In your Firebase project, click "Authentication" in the sidebar</li>
                <li>Click "Get started"</li>
                <li>Go to "Sign-in method" tab</li>
                <li>Enable "Email/Password" and "Google" providers</li>
                <li>For Google: Add your domain to authorized domains</li>
              </ol>
              <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-sm">
                <strong>Authorized Domains:</strong> Add <code>localhost</code> for development and your production domain
              </div>
            </div>

            {/* Step 3 */}
            <div className="border-l-4 border-primary pl-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">Step 3</Badge>
                <h3 className="font-semibold">Create Web App</h3>
              </div>
              <ol className="list-decimal list-inside space-y-1 text-sm mb-3">
                <li>In Firebase project overview, click the web icon {`</>`}</li>
                <li>Register app with nickname: <code className="bg-gray-100 px-1 rounded">fixr-web</code></li>
                <li>Don't set up Firebase Hosting yet</li>
                <li>Copy the configuration object</li>
              </ol>
            </div>

            {/* Step 4 */}
            <div className="border-l-4 border-primary pl-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">Step 4</Badge>
                <h3 className="font-semibold">Set up Firestore Database</h3>
              </div>
              <ol className="list-decimal list-inside space-y-1 text-sm mb-3">
                <li>In Firebase sidebar, click "Firestore Database"</li>
                <li>Click "Create database"</li>
                <li>Start in "test mode" for development</li>
                <li>Choose your preferred location (Europe for UK users)</li>
              </ol>
              <div className="bg-blue-50 border border-blue-200 rounded p-3 text-sm">
                <strong>Security:</strong> Test mode allows read/write access. Update rules for production!
              </div>
            </div>

            {/* Step 5 */}
            <div className="border-l-4 border-primary pl-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">Step 5</Badge>
                <h3 className="font-semibold">Configure Environment Variables</h3>
              </div>
              <p className="text-sm mb-3">Add these values from your Firebase config to <code className="bg-gray-100 px-1 rounded">.env.local</code>:</p>
              
              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm font-mono">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-green-400"># Firebase Configuration</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(`NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-ABCDEF123`)}
                    className="h-6 p-1 text-gray-400 hover:text-white"
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
                <div className="space-y-1">
                  <div>NEXT_PUBLIC_FIREBASE_API_KEY=<span className="text-yellow-300">your_api_key_here</span></div>
                  <div>NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=<span className="text-yellow-300">your_project.firebaseapp.com</span></div>
                  <div>NEXT_PUBLIC_FIREBASE_PROJECT_ID=<span className="text-yellow-300">your_project_id</span></div>
                  <div>NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=<span className="text-yellow-300">your_project.appspot.com</span></div>
                  <div>NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=<span className="text-yellow-300">123456789</span></div>
                  <div>NEXT_PUBLIC_FIREBASE_APP_ID=<span className="text-yellow-300">1:123456789:web:abcdef</span></div>
                  <div>NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=<span className="text-yellow-300">G-ABCDEF123</span></div>
                </div>
              </div>
            </div>

            {/* Step 6 */}
            <div className="border-l-4 border-primary pl-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">Step 6</Badge>
                <h3 className="font-semibold">Test the Integration</h3>
              </div>
              <ol className="list-decimal list-inside space-y-1 text-sm mb-3">
                <li>Restart your development server</li>
                <li>Visit the chat page and click the user icon</li>
                <li>Try signing up with email or Google</li>
                <li>Check Firebase Console → Authentication to see the new user</li>
              </ol>
            </div>
          </CardContent>
        </Card>

        {/* Security Notes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security & Production Notes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-red-50 border border-red-200 rounded p-3">
              <h4 className="font-semibold text-red-800 mb-1">⚠️ Important for Production</h4>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Update Firestore security rules before going live</li>
                <li>• Remove test mode database rules</li>
                <li>• Configure proper authentication domains</li>
                <li>• Set up backup and monitoring</li>
              </ul>
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded p-3">
              <h4 className="font-semibold text-green-800 mb-1">✅ What's Included</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• User authentication with email/password and Google</li>
                <li>• User profile management</li>
                <li>• Job posting and management system</li>
                <li>• Real-time updates and synchronization</li>
                <li>• File storage for photos and documents</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Button asChild variant="outline">
                <Link href="/chat">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Test Authentication
                </Link>
              </Button>
              
              <Button asChild variant="outline">
                <Link href="/dev">
                  <Database className="h-4 w-4 mr-2" />
                  Development Dashboard
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}