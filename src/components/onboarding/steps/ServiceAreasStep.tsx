'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { MapPin, Plus, X } from 'lucide-react'
import { TradeProfile, ServiceArea } from '@/lib/types/trades'

interface ServiceAreasStepProps {
  profile: Partial<TradeProfile>
  onUpdateProfile: (updates: Partial<TradeProfile>) => Promise<void>
  onStepComplete: (completed: boolean) => void
}

export function ServiceAreasStep({ profile, onUpdateProfile, onStepComplete }: ServiceAreasStepProps) {
  const [serviceAreas, setServiceAreas] = useState<ServiceArea[]>(profile.serviceAreas || [])
  const [newArea, setNewArea] = useState({
    postcode: '',
    maxDistance: 10,
    emergencyService: false,
    sameDayService: false,
    travelFee: 0
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    // Check if step is complete
    const isComplete = serviceAreas.length > 0
    onStepComplete(!!isComplete)
  }, [serviceAreas, onStepComplete])

  const handleAddArea = () => {
    if (newArea.postcode) {
      const area: ServiceArea = {
        ...newArea,
        postcode: newArea.postcode.toUpperCase()
      }
      setServiceAreas([...serviceAreas, area])
      setNewArea({
        postcode: '',
        maxDistance: 10,
        emergencyService: false,
        sameDayService: false,
        travelFee: 0
      })
    }
  }

  const handleRemoveArea = (index: number) => {
    setServiceAreas(serviceAreas.filter((_, i) => i !== index))
  }

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await onUpdateProfile({
        serviceAreas: serviceAreas
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-medium text-blue-800">Define your service areas</h3>
            <p className="text-sm text-blue-700 mt-1">
              Set up the areas where you work and your travel policies. 
              You can cover multiple postcodes with different terms.
            </p>
          </div>
        </div>
      </div>

      {/* Current Service Areas */}
      {serviceAreas.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Your Service Areas</CardTitle>
            <CardDescription>
              Areas where you currently offer services
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {serviceAreas.map((area, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{area.postcode}</span>
                    <Badge variant="outline">{area.maxDistance} miles radius</Badge>
                    {area.emergencyService && (
                      <Badge variant="destructive">Emergency</Badge>
                    )}
                    {area.sameDayService && (
                      <Badge variant="secondary">Same Day</Badge>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {area.travelFee > 0 && `Travel fee: £${area.travelFee}`}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveArea(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Add New Service Area */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Add Service Area</CardTitle>
          <CardDescription>
            Add a new postcode area where you provide services
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="postcode">Postcode/Area *</Label>
              <Input
                id="postcode"
                value={newArea.postcode}
                onChange={(e) => setNewArea({ ...newArea, postcode: e.target.value.toUpperCase() })}
                placeholder="SW1A 1AA or SW1A"
                required
              />
              <p className="text-xs text-muted-foreground">
                Full postcode or area code (e.g., SW1A 1AA or SW1A)
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="maxDistance">Maximum Travel Distance (miles)</Label>
              <Input
                id="maxDistance"
                type="number"
                min="1"
                max="50"
                value={newArea.maxDistance}
                onChange={(e) => setNewArea({ ...newArea, maxDistance: parseInt(e.target.value) || 10 })}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="emergency"
                  checked={newArea.emergencyService}
                  onCheckedChange={(checked) => setNewArea({ ...newArea, emergencyService: !!checked })}
                />
                <Label htmlFor="emergency">Emergency service available</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="sameDay"
                  checked={newArea.sameDayService}
                  onCheckedChange={(checked) => setNewArea({ ...newArea, sameDayService: !!checked })}
                />
                <Label htmlFor="sameDay">Same-day service available</Label>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="travelFee">Travel Fee (£)</Label>
              <Input
                id="travelFee"
                type="number"
                min="0"
                step="0.01"
                value={newArea.travelFee}
                onChange={(e) => setNewArea({ ...newArea, travelFee: parseFloat(e.target.value) || 0 })}
                placeholder="0.00"
              />
              <p className="text-xs text-muted-foreground">
                Additional charge for travel to this area
              </p>
            </div>
          </div>
          
          <Button 
            onClick={handleAddArea}
            disabled={!newArea.postcode}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Service Area
          </Button>
        </CardContent>
      </Card>

      {/* Service Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Service Guidelines</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="font-medium">Emergency Service</div>
              <ul className="text-muted-foreground space-y-1">
                <li>• Available 24/7 including weekends</li>
                <li>• Response within 2 hours</li>
                <li>• Premium rates apply</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <div className="font-medium">Same-Day Service</div>
              <ul className="text-muted-foreground space-y-1">
                <li>• Jobs booked by 2pm, completed same day</li>
                <li>• Subject to availability</li>
                <li>• Higher rates than standard booking</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded p-3 text-sm">
            <div className="font-medium text-green-800">Pro Tip</div>
            <div className="text-green-700 mt-1">
              Offering emergency and same-day services can increase your earnings by up to 40%. 
              Consider your availability carefully.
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