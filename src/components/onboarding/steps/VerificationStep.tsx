'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Upload, FileText, Shield, AlertTriangle } from 'lucide-react'
import { TradeProfile } from '@/lib/types/trades'

interface VerificationStepProps {
  profile: Partial<TradeProfile>
  onUpdateProfile: (updates: Partial<TradeProfile>) => Promise<void>
  onStepComplete: (completed: boolean) => void
}

export function VerificationStep({ profile, onUpdateProfile, onStepComplete }: VerificationStepProps) {
  const [documents, setDocuments] = useState({
    insurance: false,
    qualifications: false,
    gaseSafe: false,
    electrical: false
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    // Check if step is complete (at least insurance required)
    const isComplete = documents.insurance
    onStepComplete(!!isComplete)
  }, [documents, onStepComplete])

  const handleDocumentUpload = (type: keyof typeof documents) => {
    // Simulate file upload
    setDocuments(prev => ({ ...prev, [type]: true }))
  }

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await onUpdateProfile({
        verification: {
          ...profile.verification,
          insurance: documents.insurance,
          qualifications: documents.qualifications
        }
      })
    } finally {
      setSaving(false)
    }
  }

  const verificationDocs = [
    {
      id: 'insurance',
      title: 'Public Liability Insurance',
      description: 'Valid insurance policy (minimum £1M coverage)',
      required: true,
      icon: Shield,
      uploaded: documents.insurance
    },
    {
      id: 'qualifications',
      title: 'Trade Qualifications',
      description: 'Certificates, diplomas, or apprenticeship completion',
      required: true,
      icon: FileText,
      uploaded: documents.qualifications
    },
    {
      id: 'gaseSafe',
      title: 'Gas Safe Registration',
      description: 'Required for gas work',
      required: false,
      icon: AlertTriangle,
      uploaded: documents.gaseSafe
    },
    {
      id: 'electrical',
      title: 'Electrical Certification',
      description: 'NICEIC, NAPIT, or equivalent',
      required: false,
      icon: FileText,
      uploaded: documents.electrical
    }
  ]

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-medium text-blue-800">Verification builds trust</h3>
            <p className="text-sm text-blue-700 mt-1">
              Verified tradespeople get 3x more bookings and can charge premium rates. 
              Upload your documents to stand out from the competition.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {verificationDocs.map((doc) => {
          const IconComponent = doc.icon
          return (
            <Card key={doc.id} className={doc.uploaded ? 'border-green-200 bg-green-50/50' : ''}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <IconComponent className="h-5 w-5" />
                  {doc.title}
                  {doc.required && <Badge variant="destructive">Required</Badge>}
                </CardTitle>
                <CardDescription>{doc.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {doc.uploaded ? (
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <FileText className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="text-sm">
                      <div className="font-medium text-green-800">Document uploaded</div>
                      <div className="text-green-600">Under review</div>
                    </div>
                    <Badge variant="secondary">Pending Verification</Badge>
                  </div>
                ) : (
                  <div className="text-center space-y-3">
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
                      <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <div className="text-sm text-muted-foreground">
                        Drag & drop or click to upload
                      </div>
                    </div>
                    <Button 
                      onClick={() => handleDocumentUpload(doc.id as keyof typeof documents)}
                      size="sm"
                      variant={doc.required ? "default" : "outline"}
                    >
                      Upload Document
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Document Requirements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Documents must be current and not expired</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Clear, high-quality photos or scans</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>All text must be clearly readable</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Accepted formats: PDF, JPG, PNG (max 10MB)</span>
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-sm">
            <div className="font-medium text-yellow-800">Verification Process</div>
            <div className="text-yellow-700 mt-1">
              Documents are typically reviewed within 24-48 hours. 
              You'll receive an email notification once verification is complete.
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