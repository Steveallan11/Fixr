'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PoundSterling, Clock, AlertCircle, TrendingUp } from 'lucide-react'
import { TradeProfile, PricingStructure } from '@/lib/types/trades'

interface PricingStepProps {
  profile: Partial<TradeProfile>
  onUpdateProfile: (updates: Partial<TradeProfile>) => Promise<void>
  onStepComplete: (completed: boolean) => void
}

export function PricingStep({ profile, onUpdateProfile, onStepComplete }: PricingStepProps) {
  const [pricing, setPricing] = useState<PricingStructure>({
    calloutFee: {
      standard: profile.pricing?.calloutFee?.standard || 0,
      sameDay: profile.pricing?.calloutFee?.sameDay || 0,
      emergency: profile.pricing?.calloutFee?.emergency || 0
    },
    hourlyRate: {
      standard: profile.pricing?.hourlyRate?.standard || 0,
      weekend: profile.pricing?.hourlyRate?.weekend || 0,
      evening: profile.pricing?.hourlyRate?.evening || 0,
      emergency: profile.pricing?.hourlyRate?.emergency || 0
    },
    minimumBooking: profile.pricing?.minimumBooking || 1,
    materials: profile.pricing?.materials || 'cost_plus_markup',
    materialMarkup: profile.pricing?.materialMarkup || 20
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    // Check if step is complete
    const isComplete = 
      pricing.calloutFee.standard > 0 && 
      pricing.hourlyRate.standard > 0

    onStepComplete(!!isComplete)
  }, [pricing, onStepComplete])

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await onUpdateProfile({
        pricing: pricing
      })
    } finally {
      setSaving(false)
    }
  }

  const calculateEstimate = (hours: number, urgency: 'standard' | 'sameDay' | 'emergency') => {
    const callout = pricing.calloutFee[urgency] || pricing.calloutFee.standard
    const rate = pricing.hourlyRate[urgency] || pricing.hourlyRate.standard
    return callout + (rate * Math.max(hours, pricing.minimumBooking))
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <PoundSterling className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-medium text-blue-800">Set competitive rates</h3>
            <p className="text-sm text-blue-700 mt-1">
              Your pricing affects how often you're booked. Research local rates and 
              consider your experience level. You can always adjust these later.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Call-out Fees */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Call-out Fees
            </CardTitle>
            <CardDescription>
              Fixed charges for visiting the job site
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="calloutStandard">Standard Call-out Fee *</Label>
              <div className="relative">
                <PoundSterling className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="calloutStandard"
                  type="number"
                  min="0"
                  step="5"
                  className="pl-10"
                  value={pricing.calloutFee.standard}
                  onChange={(e) => setPricing({
                    ...pricing,
                    calloutFee: {
                      ...pricing.calloutFee,
                      standard: parseFloat(e.target.value) || 0
                    }
                  })}
                  placeholder="50"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="calloutSameDay">Same-day Call-out Fee</Label>
              <div className="relative">
                <PoundSterling className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="calloutSameDay"
                  type="number"
                  min="0"
                  step="5"
                  className="pl-10"
                  value={pricing.calloutFee.sameDay}
                  onChange={(e) => setPricing({
                    ...pricing,
                    calloutFee: {
                      ...pricing.calloutFee,
                      sameDay: parseFloat(e.target.value) || 0
                    }
                  })}
                  placeholder="75"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Usually 25-50% higher than standard
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="calloutEmergency">Emergency Call-out Fee</Label>
              <div className="relative">
                <PoundSterling className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="calloutEmergency"
                  type="number"
                  min="0"
                  step="10"
                  className="pl-10"
                  value={pricing.calloutFee.emergency}
                  onChange={(e) => setPricing({
                    ...pricing,
                    calloutFee: {
                      ...pricing.calloutFee,
                      emergency: parseFloat(e.target.value) || 0
                    }
                  })}
                  placeholder="100"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Typically 2-3x standard rate for 24/7 service
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Hourly Rates */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Hourly Rates
            </CardTitle>
            <CardDescription>
              Labour charges per hour of work
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="hourlyStandard">Standard Hourly Rate *</Label>
              <div className="relative">
                <PoundSterling className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="hourlyStandard"
                  type="number"
                  min="0"
                  step="5"
                  className="pl-10"
                  value={pricing.hourlyRate.standard}
                  onChange={(e) => setPricing({
                    ...pricing,
                    hourlyRate: {
                      ...pricing.hourlyRate,
                      standard: parseFloat(e.target.value) || 0
                    }
                  })}
                  placeholder="45"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="hourlyWeekend">Weekend Rate</Label>
              <div className="relative">
                <PoundSterling className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="hourlyWeekend"
                  type="number"
                  min="0"
                  step="5"
                  className="pl-10"
                  value={pricing.hourlyRate.weekend}
                  onChange={(e) => setPricing({
                    ...pricing,
                    hourlyRate: {
                      ...pricing.hourlyRate,
                      weekend: parseFloat(e.target.value) || 0
                    }
                  })}
                  placeholder="55"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="hourlyEvening">Evening Rate (after 6pm)</Label>
              <div className="relative">
                <PoundSterling className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="hourlyEvening"
                  type="number"
                  min="0"
                  step="5"
                  className="pl-10"
                  value={pricing.hourlyRate.evening}
                  onChange={(e) => setPricing({
                    ...pricing,
                    hourlyRate: {
                      ...pricing.hourlyRate,
                      evening: parseFloat(e.target.value) || 0
                    }
                  })}
                  placeholder="55"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="hourlyEmergency">Emergency Rate</Label>
              <div className="relative">
                <PoundSterling className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="hourlyEmergency"
                  type="number"
                  min="0"
                  step="10"
                  className="pl-10"
                  value={pricing.hourlyRate.emergency}
                  onChange={(e) => setPricing({
                    ...pricing,
                    hourlyRate: {
                      ...pricing.hourlyRate,
                      emergency: parseFloat(e.target.value) || 0
                    }
                  })}
                  placeholder="75"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Additional Settings</CardTitle>
          <CardDescription>
            Booking policies and material handling
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minimumBooking">Minimum Booking (hours)</Label>
              <Select
                value={pricing.minimumBooking.toString()}
                onValueChange={(value) => setPricing({
                  ...pricing,
                  minimumBooking: parseFloat(value)
                })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.5">30 minutes</SelectItem>
                  <SelectItem value="1">1 hour</SelectItem>
                  <SelectItem value="1.5">1.5 hours</SelectItem>
                  <SelectItem value="2">2 hours</SelectItem>
                  <SelectItem value="3">3 hours</SelectItem>
                  <SelectItem value="4">4 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="materials">Materials Pricing</Label>
              <Select
                value={pricing.materials}
                onValueChange={(value) => setPricing({
                  ...pricing,
                  materials: value as any
                })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cost_plus_markup">Cost + Markup</SelectItem>
                  <SelectItem value="quote_separately">Quote Separately</SelectItem>
                  <SelectItem value="included">Included in Labour</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {pricing.materials === 'cost_plus_markup' && (
              <div className="space-y-2">
                <Label htmlFor="materialMarkup">Material Markup (%)</Label>
                <Input
                  id="materialMarkup"
                  type="number"
                  min="0"
                  max="100"
                  value={pricing.materialMarkup}
                  onChange={(e) => setPricing({
                    ...pricing,
                    materialMarkup: parseFloat(e.target.value) || 0
                  })}
                  placeholder="20"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Pricing Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Pricing Preview
          </CardTitle>
          <CardDescription>
            How your rates will appear to customers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                £{calculateEstimate(2, 'standard')}
              </div>
              <div className="text-sm text-muted-foreground">
                2-hour standard job
              </div>
              <Badge variant="secondary">Most Popular</Badge>
            </div>
            
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                £{calculateEstimate(2, 'sameDay')}
              </div>
              <div className="text-sm text-muted-foreground">
                2-hour same-day job
              </div>
              <Badge variant="outline">Same Day</Badge>
            </div>
            
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-red-600">
                £{calculateEstimate(2, 'emergency')}
              </div>
              <div className="text-sm text-muted-foreground">
                2-hour emergency job
              </div>
              <Badge variant="destructive">Emergency</Badge>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-muted-foreground">
            * Estimates include call-out fee + minimum booking hours. 
            Materials and travel fees may apply separately.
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