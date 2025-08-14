'use client'

import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TradeProfile, BusinessInfo } from '@/lib/types/trades'

interface BusinessInfoStepProps {
  profile: Partial<TradeProfile>
  onUpdateProfile: (updates: Partial<TradeProfile>) => Promise<void>
  onStepComplete: (completed: boolean) => void
}

export function BusinessInfoStep({ profile, onUpdateProfile, onStepComplete }: BusinessInfoStepProps) {
  const [formData, setFormData] = useState<BusinessInfo>({
    businessName: profile.businessName || '',
    registrationNumber: profile.registrationNumber || '',
    vatNumber: profile.vatNumber || '',
    website: profile.website || '',
    description: profile.description || '',
    establishedYear: profile.establishedYear || new Date().getFullYear(),
    employeeCount: profile.employeeCount || '1'
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    // Check if step is complete
    const isComplete = 
      formData.businessName && 
      formData.description && 
      formData.establishedYear

    onStepComplete(!!isComplete)
  }, [formData, onStepComplete])

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await onUpdateProfile(formData)
    } finally {
      setSaving(false)
    }
  }

  const currentYear = new Date().getFullYear()
  const yearOptions = Array.from({ length: 50 }, (_, i) => currentYear - i)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Business Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Business Details</CardTitle>
            <CardDescription>
              Information about your business or sole trading
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="businessName">Business Name *</Label>
              <Input
                id="businessName"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                placeholder="Your business or trading name"
                required
              />
              <p className="text-xs text-muted-foreground">
                This will be displayed to customers
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Business Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your services, specialities, and what makes you stand out..."
                rows={4}
                required
              />
              <p className="text-xs text-muted-foreground">
                {formData.description.length}/500 characters
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="establishedYear">Established Year *</Label>
                <Select
                  value={formData.establishedYear.toString()}
                  onValueChange={(value) => setFormData({ ...formData, establishedYear: parseInt(value) })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {yearOptions.map(year => (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="employeeCount">Team Size</Label>
                <Select
                  value={formData.employeeCount}
                  onValueChange={(value) => setFormData({ ...formData, employeeCount: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Just me</SelectItem>
                    <SelectItem value="2-5">2-5 people</SelectItem>
                    <SelectItem value="6-10">6-10 people</SelectItem>
                    <SelectItem value="11-25">11-25 people</SelectItem>
                    <SelectItem value="25+">25+ people</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Registration & Legal */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Registration & Legal</CardTitle>
            <CardDescription>
              Optional business registration details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="registrationNumber">Company Registration Number</Label>
              <Input
                id="registrationNumber"
                value={formData.registrationNumber}
                onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                placeholder="12345678"
              />
              <p className="text-xs text-muted-foreground">
                Companies House registration number (if applicable)
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="vatNumber">VAT Number</Label>
              <Input
                id="vatNumber"
                value={formData.vatNumber}
                onChange={(e) => setFormData({ ...formData, vatNumber: e.target.value })}
                placeholder="GB123456789"
              />
              <p className="text-xs text-muted-foreground">
                If you're VAT registered
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://your-website.com"
              />
              <p className="text-xs text-muted-foreground">
                Your business website or social media page
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm">
              <div className="font-medium text-green-800 mb-1">Professional Benefits</div>
              <ul className="text-green-700 space-y-1">
                <li>• Higher customer trust and conversion</li>
                <li>• Priority in search results</li>
                <li>• Access to larger commercial jobs</li>
                <li>• Professional profile badge</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Save Progress */}
      <div className="flex justify-end">
        <Button onClick={handleSubmit} disabled={saving}>
          {saving ? 'Saving...' : 'Save Progress'}
        </Button>
      </div>
    </div>
  )
}