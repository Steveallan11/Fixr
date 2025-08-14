'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/hooks/useAuth'
import { FirestoreService } from '@/lib/firebase/firestore'
import { TradeOnboarding } from '@/components/onboarding/TradeOnboarding'
import { TradeProfile, ONBOARDING_STEPS } from '@/lib/types/trades'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Loader2, ArrowLeft } from 'lucide-react'

export default function OnboardingPage() {
  const { user, profile, loading } = useAuth()
  const router = useRouter()
  const [tradeProfile, setTradeProfile] = useState<Partial<TradeProfile> | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/chat') // Redirect to chat with auth modal
        return
      }

      if (profile?.role !== 'tradesperson') {
        router.push('/chat') // Redirect non-tradespeople
        return
      }

      loadTradeProfile()
    }
  }, [user, profile, loading, router])

  const loadTradeProfile = async () => {
    if (!user) return

    try {
      const { profile: existingProfile } = await FirestoreService.getTradeProfile(user.uid)
      
      if (existingProfile) {
        setTradeProfile(existingProfile as Partial<TradeProfile>)
      } else {
        // Initialize new trade profile
        const newProfile: Partial<TradeProfile> = {
          uid: user.uid,
          email: user.email || '',
          phoneNumber: user.phoneNumber || '',
          businessName: '',
          trades: [],
          skills: [],
          verificationDocuments: [],
          serviceAreas: [],
          pricing: {
            calloutFee: { standard: 0, sameDay: 0, emergency: 0 },
            hourlyRate: { standard: 0, weekend: 0, evening: 0, emergency: 0 },
            minimumBooking: 1,
            materials: 'cost_plus_markup',
            materialMarkup: 20
          },
          availability: {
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
            holidayDates: []
          },
          portfolio: {
            photos: [],
            descriptions: [],
            beforeAfter: []
          },
          reviews: {
            average: 0,
            count: 0,
            recent: []
          },
          verification: {
            identity: false,
            insurance: false,
            qualifications: false,
            backgroundCheck: false,
            overallStatus: 'pending'
          },
          onboarding: {
            currentStep: 0,
            completed: false,
            steps: ONBOARDING_STEPS.map(step => ({ ...step }))
          },
          status: 'onboarding',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        setTradeProfile(newProfile)
      }
    } catch (err) {
      setError('Failed to load profile')
      console.error('Error loading trade profile:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateProfile = async (updates: Partial<TradeProfile>) => {
    if (!user || !tradeProfile) return

    try {
      const updatedProfile = { ...tradeProfile, ...updates, updatedAt: new Date().toISOString() }
      
      // Save to Firestore
      if (tradeProfile.uid) {
        // Update existing profile
        await FirestoreService.updateTradeProfile(user.uid, updates)
      } else {
        // Create new profile
        await FirestoreService.createTradeProfile(updatedProfile as any)
      }
      
      setTradeProfile(updatedProfile)
    } catch (err) {
      console.error('Error updating profile:', err)
      throw new Error('Failed to save profile')
    }
  }

  const handleComplete = async () => {
    if (!tradeProfile) return

    try {
      await handleUpdateProfile({
        onboarding: {
          ...tradeProfile.onboarding!,
          completed: true
        },
        status: 'active'
      })

      router.push('/dashboard') // Redirect to tradesperson dashboard
    } catch (err) {
      console.error('Error completing onboarding:', err)
    }
  }

  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Error Loading Profile</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={loadTradeProfile} className="w-full">
              Try Again
            </Button>
            <Button variant="outline" onClick={() => router.push('/chat')} className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Chat
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!tradeProfile) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">No profile found</p>
          <Button onClick={() => router.push('/chat')}>
            Back to Chat
          </Button>
        </div>
      </div>
    )
  }

  return (
    <TradeOnboarding
      profile={tradeProfile}
      onUpdateProfile={handleUpdateProfile}
      onComplete={handleComplete}
    />
  )
}