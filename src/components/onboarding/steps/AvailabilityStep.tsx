'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, Calendar } from 'lucide-react'
import { TradeProfile, Availability } from '@/lib/types/trades'

interface AvailabilityStepProps {
  profile: Partial<TradeProfile>
  onUpdateProfile: (updates: Partial<TradeProfile>) => Promise<void>
  onStepComplete: (completed: boolean) => void
}

const DAYS = [
  { id: 'monday', label: 'Monday' },
  { id: 'tuesday', label: 'Tuesday' },
  { id: 'wednesday', label: 'Wednesday' },
  { id: 'thursday', label: 'Thursday' },
  { id: 'friday', label: 'Friday' },
  { id: 'saturday', label: 'Saturday' },
  { id: 'sunday', label: 'Sunday' }
]

export function AvailabilityStep({ profile, onUpdateProfile, onStepComplete }: AvailabilityStepProps) {
  const [availability, setAvailability] = useState<Availability>({
    workingHours: {
      monday: { enabled: true, start: '08:00', end: '17:00' },
      tuesday: { enabled: true, start: '08:00', end: '17:00' },
      wednesday: { enabled: true, start: '08:00', end: '17:00' },
      thursday: { enabled: true, start: '08:00', end: '17:00' },
      friday: { enabled: true, start: '08:00', end: '17:00' },
      saturday: { enabled: false, start: '09:00', end: '15:00' },
      sunday: { enabled: false, start: '09:00', end: '15:00' }
    },
    emergencyAvailable: false,
    sameDayBookings: true,
    advanceBookingDays: 30,
    holidayDates: [],
    ...profile.availability
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    // Check if step is complete (at least one working day)
    const hasWorkingDays = Object.values(availability.workingHours).some(day => day.enabled)
    onStepComplete(hasWorkingDays)
  }, [availability, onStepComplete])

  const handleDayToggle = (dayId: string, enabled: boolean) => {
    setAvailability({
      ...availability,
      workingHours: {
        ...availability.workingHours,
        [dayId]: {
          ...availability.workingHours[dayId],
          enabled
        }
      }
    })
  }

  const handleTimeChange = (dayId: string, field: 'start' | 'end', value: string) => {
    setAvailability({
      ...availability,
      workingHours: {
        ...availability.workingHours,
        [dayId]: {
          ...availability.workingHours[dayId],
          [field]: value
        }
      }
    })
  }

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await onUpdateProfile({
        availability: availability
      })
    } finally {
      setSaving(false)
    }
  }

  const enabledDays = Object.entries(availability.workingHours)
    .filter(([_, day]) => day.enabled)
    .map(([dayId, _]) => dayId)

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-medium text-blue-800">Set your availability</h3>
            <p className="text-sm text-blue-700 mt-1">
              Define when you're available for work. Customers will only see available 
              time slots when booking your services.
            </p>
          </div>
        </div>
      </div>

      {/* Working Hours */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Working Hours
          </CardTitle>
          <CardDescription>
            Set your standard working hours for each day
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {DAYS.map((day) => {
            const dayData = availability.workingHours[day.id]
            return (
              <div key={day.id} className="flex items-center gap-4 p-3 border rounded-lg">
                <div className="flex items-center space-x-2 w-24">
                  <Checkbox
                    checked={dayData.enabled}
                    onCheckedChange={(checked) => handleDayToggle(day.id, !!checked)}
                  />
                  <Label className="text-sm font-medium">{day.label}</Label>
                </div>
                
                {dayData.enabled ? (
                  <div className="flex items-center gap-2 flex-1">
                    <Input
                      type="time"
                      value={dayData.start}
                      onChange={(e) => handleTimeChange(day.id, 'start', e.target.value)}
                      className="w-32"
                    />
                    <span className="text-muted-foreground">to</span>
                    <Input
                      type="time"
                      value={dayData.end}
                      onChange={(e) => handleTimeChange(day.id, 'end', e.target.value)}
                      className="w-32"
                    />
                  </div>
                ) : (
                  <div className="flex-1 text-sm text-muted-foreground">
                    Not available
                  </div>
                )}
              </div>
            )
          })}
          
          <div className="bg-green-50 border border-green-200 rounded p-3 text-sm">
            <div className="font-medium text-green-800">Summary</div>
            <div className="text-green-700 mt-1">
              Working {enabledDays.length} days per week
              {enabledDays.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {enabledDays.map(dayId => {
                    const day = DAYS.find(d => d.id === dayId)
                    return (
                      <Badge key={dayId} variant="secondary" className="text-xs">
                        {day?.label}
                      </Badge>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Booking Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Booking Preferences
          </CardTitle>
          <CardDescription>
            How far in advance can customers book and special services
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="advanceBooking">Maximum Advance Booking (days)</Label>
              <Input
                id="advanceBooking"
                type="number"
                min="1"
                max="365"
                value={availability.advanceBookingDays}
                onChange={(e) => setAvailability({
                  ...availability,
                  advanceBookingDays: parseInt(e.target.value) || 30
                })}
              />
              <p className="text-xs text-muted-foreground">
                How far ahead customers can book appointments
              </p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="sameDayBookings"
                checked={availability.sameDayBookings}
                onCheckedChange={(checked) => setAvailability({
                  ...availability,
                  sameDayBookings: !!checked
                })}
              />
              <Label htmlFor="sameDayBookings">Accept same-day bookings</Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="emergencyAvailable"
                checked={availability.emergencyAvailable}
                onCheckedChange={(checked) => setAvailability({
                  ...availability,
                  emergencyAvailable: !!checked
                })}
              />
              <Label htmlFor="emergencyAvailable">Available for emergency call-outs (24/7)</Label>
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-sm">
            <div className="font-medium text-yellow-800">Special Service Benefits</div>
            <ul className="text-yellow-700 mt-1 space-y-1">
              <li>• Same-day bookings earn 25-40% premium rates</li>
              <li>• Emergency services can charge 2-3x standard rates</li>
              <li>• Priority placement in search results</li>
              <li>• Higher customer satisfaction scores</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Time Slot Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Customer View Preview</CardTitle>
          <CardDescription>
            How customers will see your availability
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg p-4 bg-gray-50">
            <div className="text-sm font-medium mb-2">Available Time Slots</div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {enabledDays.slice(0, 3).map(dayId => {
                const day = DAYS.find(d => d.id === dayId)
                const dayData = availability.workingHours[dayId]
                return (
                  <div key={dayId} className="text-center p-2 bg-white border rounded">
                    <div className="text-xs font-medium">{day?.label}</div>
                    <div className="text-xs text-muted-foreground">
                      {dayData.start} - {dayData.end}
                    </div>
                  </div>
                )
              })}
              {enabledDays.length > 3 && (
                <div className="text-center p-2 bg-white border rounded text-xs text-muted-foreground">
                  +{enabledDays.length - 3} more days
                </div>
              )}
            </div>
            
            <div className="mt-3 text-xs text-muted-foreground">
              {availability.sameDayBookings && "✓ Same-day bookings available"}
              {availability.emergencyAvailable && " • ✓ Emergency service 24/7"}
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