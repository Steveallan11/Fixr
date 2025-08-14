'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, XCircle, Settings, MessageSquare, Database, User, Target } from 'lucide-react'
import Link from 'next/link'

export default function DevPage() {
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState<{success: boolean, message: string} | null>(null)

  const testAIConnection = async () => {
    setTesting(true)
    setTestResult(null)

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'Test connection',
          conversationHistory: []
        })
      })

      if (response.ok) {
        setTestResult({ success: true, message: 'AI integration working!' })
      } else {
        const errorData = await response.json()
        setTestResult({ success: false, message: errorData.error || 'Connection failed' })
      }
    } catch {
      setTestResult({ success: false, message: 'Network error - check your setup' })
    } finally {
      setTesting(false)
    }
  }

  const hasOpenAIKey = !!process.env.NEXT_PUBLIC_OPENAI_ENABLED

  return (
    <div className="min-h-screen p-4 bg-canvas">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Fixr AI Integration</h1>
          <p className="text-muted-foreground">Configure and test your AI setup</p>
        </div>

        {/* Status Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Integration Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>OpenAI API Connection</span>
              {hasOpenAIKey ? (
                <Badge variant="default" className="bg-green-100 text-green-800">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Configured
                </Badge>
              ) : (
                <Badge variant="destructive">
                  <XCircle className="h-4 w-4 mr-1" />
                  Not configured
                </Badge>
              )}
            </div>
            
            <div className="flex items-center justify-between">
              <span>Chat Interface</span>
              <Badge variant="default" className="bg-blue-100 text-blue-800">
                <CheckCircle className="h-4 w-4 mr-1" />
                Ready
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <span>API Endpoints</span>
              <Badge variant="default" className="bg-blue-100 text-blue-800">
                <CheckCircle className="h-4 w-4 mr-1" />
                Deployed
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Setup Instructions */}
        {!hasOpenAIKey && (
          <Card>
            <CardHeader>
              <CardTitle>Setup OpenAI Integration</CardTitle>
              <CardDescription>
                To enable real AI responses, you need to configure your OpenAI API key
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-semibold mb-2">Quick Setup:</h4>
                <ol className="list-decimal list-inside space-y-1 text-sm">
                  <li>Get your API key from <a href="https://platform.openai.com/api-keys" target="_blank" className="text-blue-600 hover:underline">OpenAI Platform</a></li>
                  <li>Create a <code className="bg-gray-100 px-1 rounded">.env.local</code> file in your project root</li>
                  <li>Add: <code className="bg-gray-100 px-1 rounded">OPENAI_API_KEY=your_key_here</code></li>
                  <li>Add: <code className="bg-gray-100 px-1 rounded">NEXT_PUBLIC_OPENAI_ENABLED=true</code></li>
                  <li>Restart your development server</li>
                </ol>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold mb-2">💡 Pro Tip:</h4>
                <p className="text-sm">The app works in demo mode without an API key - you&apos;ll see simulated responses that demonstrate the conversation flow.</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Test Connection */}
        <Card>
          <CardHeader>
            <CardTitle>Test AI Connection</CardTitle>
            <CardDescription>
              Verify that your AI integration is working correctly
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={testAIConnection} 
              disabled={testing}
              className="w-full"
            >
              {testing ? 'Testing...' : 'Test AI Connection'}
            </Button>
            
            {testResult && (
              <div className={`p-4 rounded-lg ${
                testResult.success 
                  ? 'bg-green-50 border border-green-200 text-green-800' 
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}>
                <div className="flex items-center gap-2">
                  {testResult.success ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <XCircle className="h-5 w-5" />
                  )}
                  <span className="font-medium">{testResult.message}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button asChild className="w-full justify-start">
              <Link href="/chat">
                <MessageSquare className="h-4 w-4 mr-2" />
                Open Chat Interface
              </Link>
            </Button>
            
            <Button variant="outline" asChild className="w-full justify-start">
              <a href="/api/ai/chat" target="_blank">
                <Settings className="h-4 w-4 mr-2" />
                View API Endpoints
              </a>
            </Button>
            
            <Button variant="outline" asChild className="w-full justify-start">
              <Link href="/firebase-setup">
                <Database className="h-4 w-4 mr-2" />
                Firebase Setup Guide
              </Link>
            </Button>
            
            <Button variant="outline" asChild className="w-full justify-start">
              <Link href="/onboarding">
                <User className="h-4 w-4 mr-2" />
                Trade Onboarding Flow
              </Link>
            </Button>
            
            <Button variant="outline" asChild className="w-full justify-start">
              <Link href="/matching">
                <Target className="h-4 w-4 mr-2" />
                Matching Algorithm Demo
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* API Documentation */}
        <Card>
          <CardHeader>
            <CardTitle>Available Endpoints</CardTitle>
            <CardDescription>
              AI-powered endpoints ready for integration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="font-medium text-sm">POST /api/ai/chat</div>
                <div className="text-xs text-muted-foreground">Main conversation endpoint</div>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="font-medium text-sm">POST /api/ai/triage</div>
                <div className="text-xs text-muted-foreground">Issue classification & triage</div>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="font-medium text-sm">POST /api/ai/pricing</div>
                <div className="text-xs text-muted-foreground">AI-powered pricing estimates</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}