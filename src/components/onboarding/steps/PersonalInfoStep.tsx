'use client'

import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Upload, Check, X } from 'lucide-react'
import { TradeProfile } from '@/lib/types/trades'
import { useAuth } from '@/lib/hooks/useAuth'

interface PersonalInfoStepProps {
  profile: Partial<TradeProfile>
  onUpdateProfile: (updates: Partial<TradeProfile>) => Promise<void>
  onStepComplete: (completed: boolean) => void
}

export function PersonalInfoStep({ profile, onUpdateProfile, onStepComplete }: PersonalInfoStepProps) {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    email: profile.email || user?.email || '',
    phoneNumber: profile.phoneNumber || user?.phoneNumber || '',
    fullName: user?.displayName || '',
    address: '',
    postcode: '',
    dateOfBirth: '',
    nationalInsurance: ''
  })
  const [saving, setSaving] = useState(false)
  const [identityUploaded, setIdentityUploaded] = useState(false)

  useEffect(() => {
    // Check if step is complete
    const isComplete = 
      formData.email && 
      formData.phoneNumber && 
      formData.fullName && 
      formData.address && 
      formData.postcode && 
      identityUploaded

    onStepComplete(!!isComplete)
  }, [formData, identityUploaded, onStepComplete])

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await onUpdateProfile({
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        verification: {
          ...profile.verification,
          identity: identityUploaded
        }
      })
    } finally {
      setSaving(false)
    }
  }

  const handleFileUpload = () => {
    // In a real app, this would handle file upload to Firebase Storage
    // For now, we'll simulate it
    setIdentityUploaded(true)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Contact Information</CardTitle>
            <CardDescription>
              Basic contact details for customer communication
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Your legal full name"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                placeholder="+44 7700 900123"
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Address</CardTitle>
            <CardDescription>
              Your registered business or home address
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Full Address *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="123 High Street, City"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="postcode">Postcode *</Label>
              <Input
                id="postcode"
                value={formData.postcode}
                onChange={(e) => setFormData({ ...formData, postcode: e.target.value.toUpperCase() })}
                placeholder="SW1A 1AA"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input
                id="dob"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
              />
              <p className="text-xs text-muted-foreground">
                Required for background checks (not shown to customers)
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Identity Verification */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Identity Verification</CardTitle>
          <CardDescription>
            Upload a government-issued photo ID for verification
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
              <div className="text-center space-y-2">
                {identityUploaded ? (
                  <>
                    <Check className="h-12 w-12 text-green-500 mx-auto" />
                    <div className="text-sm">
                      <div className="font-medium">Identity document uploaded</div>
                      <div className="text-muted-foreground">Document under review</div>
                    </div>
                    <Badge variant="secondary">Pending Verification</Badge>
                  </>
                ) : (
                  <>
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                    <div className="text-sm">
                      <div className="font-medium">Upload Photo ID</div>
                      <div className="text-muted-foreground">
                        Driving licence, passport, or national ID card
                      </div>
                    </div>
                    <Button onClick={handleFileUpload} size="sm">
                      Choose File
                    </Button>
                  </>
                )}
              </div>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
              <div className="font-medium text-blue-800 mb-1">Why we need this:</div>
              <ul className="text-blue-700 space-y-1">
                <li>• Verify your identity for customer safety</li>
                <li>• Meet regulatory requirements for trade services</li>
                <li>• Build trust with homeowners</li>
                <li>• Prevent fraud and ensure platform security</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Progress */}
      <div className="flex justify-end">
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Saving...' : 'Save Progress'}
        </Button>
      </div>
    </div>
  )
}