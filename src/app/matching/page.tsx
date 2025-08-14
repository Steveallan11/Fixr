'use client'

import { MatchingInterface } from '@/components/matching/MatchingInterface'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Zap, Target, Clock, Shield } from 'lucide-react'
import Link from 'next/link'

export default function MatchingPage() {
  return (
    <div className="min-h-screen bg-canvas p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Trade Matching System</h1>
            <p className="text-muted-foreground mt-1">
              Intelligent algorithm connecting customers with qualified tradespeople
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/dev">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dev
            </Link>
          </Button>
        </div>

        {/* System Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-500" />
                Real-time Matching
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Instant results based on location, skills, availability, and customer preferences
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="h-5 w-5 text-green-500" />
                Smart Scoring
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Multi-factor algorithm considering verification, ratings, distance, and pricing
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5 text-orange-500" />
                Urgency Handling
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Emergency, same-day, and standard booking options with appropriate matching
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="h-5 w-5 text-purple-500" />
                Quality Assurance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Verification status, insurance, and rating filters ensure quality matches
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Algorithm Details */}
        <Card>
          <CardHeader>
            <CardTitle>Matching Algorithm</CardTitle>
            <CardDescription>
              How the system scores and ranks tradespeople for optimal customer matches
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-2">
                <h3 className="font-medium">Primary Factors (60%)</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Exact trade match</span>
                    <Badge variant="secondary">30%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Verification status</span>
                    <Badge variant="secondary">20%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Emergency capability</span>
                    <Badge variant="secondary">10%</Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-medium">Location & Availability (35%)</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Geographic distance</span>
                    <Badge variant="outline">15%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Availability match</span>
                    <Badge variant="outline">10%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Customer rating</span>
                    <Badge variant="outline">10%</Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-medium">Quality Indicators (15%)</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Same-day capability</span>
                    <Badge variant="outline">5%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Price competitiveness</span>
                    <Badge variant="outline">5%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Portfolio quality</span>
                    <Badge variant="outline">5%</Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">Demo Features</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
                <ul className="space-y-1">
                  <li>• Simulated trade profiles with realistic data</li>
                  <li>• Location-based postcode area matching</li>
                  <li>• Dynamic pricing based on urgency</li>
                  <li>• Verification status simulation</li>
                </ul>
                <ul className="space-y-1">
                  <li>• Smart filtering and sorting algorithms</li>
                  <li>• No-match scenario handling with suggestions</li>
                  <li>• Real-time search with immediate results</li>
                  <li>• Detailed match explanations and warnings</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Matching Interface */}
        <MatchingInterface />

        {/* Implementation Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Implementation Status</CardTitle>
            <CardDescription>
              Current features and production readiness
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-medium text-green-800">✅ Implemented</h3>
                <ul className="text-sm space-y-1 text-green-700">
                  <li>• Multi-factor scoring algorithm</li>
                  <li>• Trade category and urgency matching</li>
                  <li>• Budget range filtering</li>
                  <li>• Verification status preferences</li>
                  <li>• Distance-based results</li>
                  <li>• Dynamic pricing calculations</li>
                  <li>• Real-time availability checking</li>
                  <li>• No-match scenario handling</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-medium text-orange-800">🚧 Production Enhancements</h3>
                <ul className="text-sm space-y-1 text-orange-700">
                  <li>• Geospatial queries with coordinates</li>
                  <li>• Real calendar availability integration</li>
                  <li>• Machine learning score optimization</li>
                  <li>• Push notification job alerts</li>
                  <li>• Advanced search filters</li>
                  <li>• Response time analytics</li>
                  <li>• Booking conversion tracking</li>
                  <li>• A/B testing for algorithm improvements</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}