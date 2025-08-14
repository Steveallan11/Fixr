'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Upload, Image, X, Camera } from 'lucide-react'
import { TradeProfile } from '@/lib/types/trades'

interface PortfolioStepProps {
  profile: Partial<TradeProfile>
  onUpdateProfile: (updates: Partial<TradeProfile>) => Promise<void>
  onStepComplete: (completed: boolean) => void
}

export function PortfolioStep({ profile, onUpdateProfile, onStepComplete }: PortfolioStepProps) {
  const [portfolio, setPortfolio] = useState({
    photos: profile.portfolio?.photos || [],
    descriptions: profile.portfolio?.descriptions || [],
    beforeAfter: profile.portfolio?.beforeAfter || []
  })
  const [newDescription, setNewDescription] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    // Portfolio is optional, so always mark as complete
    onStepComplete(true)
  }, [onStepComplete])

  const handleAddPhoto = () => {
    // Simulate photo upload
    const newPhoto = `https://via.placeholder.com/300x200?text=Sample+Work+${portfolio.photos.length + 1}`
    setPortfolio({
      ...portfolio,
      photos: [...portfolio.photos, newPhoto]
    })
  }

  const handleRemovePhoto = (index: number) => {
    setPortfolio({
      ...portfolio,
      photos: portfolio.photos.filter((_, i) => i !== index)
    })
  }

  const handleAddDescription = () => {
    if (newDescription.trim()) {
      setPortfolio({
        ...portfolio,
        descriptions: [...portfolio.descriptions, newDescription.trim()]
      })
      setNewDescription('')
    }
  }

  const handleRemoveDescription = (index: number) => {
    setPortfolio({
      ...portfolio,
      descriptions: portfolio.descriptions.filter((_, i) => i !== index)
    })
  }

  const handleAddBeforeAfter = () => {
    // Simulate before/after upload
    const newBeforeAfter = {
      before: `https://via.placeholder.com/300x200?text=Before+${portfolio.beforeAfter.length + 1}`,
      after: `https://via.placeholder.com/300x200?text=After+${portfolio.beforeAfter.length + 1}`,
      description: 'Sample before and after transformation'
    }
    setPortfolio({
      ...portfolio,
      beforeAfter: [...portfolio.beforeAfter, newBeforeAfter]
    })
  }

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await onUpdateProfile({
        portfolio: portfolio
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Camera className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-medium text-blue-800">Showcase your work</h3>
            <p className="text-sm text-blue-700 mt-1">
              A strong portfolio increases bookings by up to 60%. Upload your best work, 
              before/after photos, and detailed descriptions to stand out.
            </p>
          </div>
        </div>
      </div>

      {/* Work Photos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Image className="h-5 w-5" />
            Work Photos
          </CardTitle>
          <CardDescription>
            Upload photos of your completed projects and quality workmanship
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {portfolio.photos.map((photo, index) => (
              <div key={index} className="relative group">
                <img
                  src={photo}
                  alt={`Work sample ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg border"
                />
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => handleRemovePhoto(index)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ))}
            
            <div
              onClick={handleAddPhoto}
              className="w-full h-32 border-2 border-dashed border-muted-foreground/25 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors"
            >
              <Upload className="h-6 w-6 text-muted-foreground mb-1" />
              <span className="text-xs text-muted-foreground">Add Photo</span>
            </div>
          </div>
          
          {portfolio.photos.length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded p-3 text-sm">
              <div className="font-medium text-green-800">
                {portfolio.photos.length} photo{portfolio.photos.length !== 1 ? 's' : ''} uploaded
              </div>
              <div className="text-green-700 mt-1">
                Great start! Upload 5-10 photos for the best customer response.
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Project Descriptions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Project Descriptions</CardTitle>
          <CardDescription>
            Describe your projects, highlighting challenges overcome and quality achieved
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {portfolio.descriptions.map((description, index) => (
            <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="flex-1 text-sm">{description}</div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveDescription(index)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          
          <div className="space-y-2">
            <Textarea
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Describe a project you're proud of - the challenge, your solution, and the results achieved..."
              rows={3}
            />
            <Button 
              onClick={handleAddDescription}
              disabled={!newDescription.trim()}
              size="sm"
            >
              Add Description
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Before & After Photos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Before & After</CardTitle>
          <CardDescription>
            Show transformations and the impact of your work
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {portfolio.beforeAfter.map((item, index) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                <div className="text-center">
                  <img
                    src={item.before}
                    alt={`Before ${index + 1}`}
                    className="w-full h-32 object-cover rounded border"
                  />
                  <Badge variant="outline" className="mt-2">Before</Badge>
                </div>
                <div className="text-center">
                  <img
                    src={item.after}
                    alt={`After ${index + 1}`}
                    className="w-full h-32 object-cover rounded border"
                  />
                  <Badge variant="secondary" className="mt-2">After</Badge>
                </div>
              </div>
              <div className="flex items-start justify-between">
                <p className="text-sm text-muted-foreground flex-1">{item.description}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setPortfolio({
                    ...portfolio,
                    beforeAfter: portfolio.beforeAfter.filter((_, i) => i !== index)
                  })}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
          
          <div
            onClick={handleAddBeforeAfter}
            className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
          >
            <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <div className="text-sm">
              <div className="font-medium">Add Before & After Photos</div>
              <div className="text-muted-foreground">
                Show the transformation your work creates
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Portfolio Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Portfolio Best Practices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="font-medium">Photo Quality</div>
              <ul className="text-muted-foreground space-y-1">
                <li>• Use good lighting (natural light preferred)</li>
                <li>• Keep photos sharp and well-focused</li>
                <li>• Show different angles and details</li>
                <li>• Include some wide shots for context</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <div className="font-medium">Content Strategy</div>
              <ul className="text-muted-foreground space-y-1">
                <li>• Focus on challenging or complex projects</li>
                <li>• Highlight premium finishes and attention to detail</li>
                <li>• Include recent work (within last 2 years)</li>
                <li>• Show variety in project types and scales</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded p-3 text-sm">
            <div className="font-medium text-yellow-800">Performance Impact</div>
            <div className="text-yellow-700 mt-1">
              Tradespeople with strong portfolios earn 40-60% more and get booked 3x more often. 
              Invest time in creating a compelling showcase of your work.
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