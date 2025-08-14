'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Clock, AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react'
import { TradeProfile, ONBOARDING_STEPS, TradeOnboardingStep } from '@/lib/types/trades'
import { PersonalInfoStep } from './steps/PersonalInfoStep'
import { BusinessInfoStep } from './steps/BusinessInfoStep'
import { TradesSkillsStep } from './steps/TradesSkillsStep'
import { VerificationStep } from './steps/VerificationStep'
import { ServiceAreasStep } from './steps/ServiceAreasStep'
import { PricingStep } from './steps/PricingStep'
import { AvailabilityStep } from './steps/AvailabilityStep'
import { PortfolioStep } from './steps/PortfolioStep'

interface TradeOnboardingProps {
  profile: Partial<TradeProfile>
  onUpdateProfile: (updates: Partial<TradeProfile>) => Promise<void>
  onComplete: () => void
}

export function TradeOnboarding({ profile, onUpdateProfile, onComplete }: TradeOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(profile.onboarding?.currentStep || 0)
  const [steps, setSteps] = useState<TradeOnboardingStep[]>(
    profile.onboarding?.steps || ONBOARDING_STEPS
  )
  const [loading, setLoading] = useState(false)

  const currentStepData = steps[currentStep]
  const progress = (steps.filter(s => s.completed).length / steps.length) * 100

  const updateStepCompletion = async (stepId: string, completed: boolean) => {
    const updatedSteps = steps.map(step => 
      step.id === stepId ? { ...step, completed } : step
    )
    setSteps(updatedSteps)
    
    await onUpdateProfile({
      onboarding: {
        currentStep,
        completed: updatedSteps.every(s => s.completed || !s.required),
        steps: updatedSteps
      }
    })
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      const nextStep = currentStep + 1
      setCurrentStep(nextStep)
      onUpdateProfile({
        onboarding: {
          ...profile.onboarding!,
          currentStep: nextStep
        }
      })
    } else {
      // Complete onboarding
      onComplete()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      const prevStep = currentStep - 1
      setCurrentStep(prevStep)
      onUpdateProfile({
        onboarding: {
          ...profile.onboarding!,
          currentStep: prevStep
        }
      })
    }
  }

  const renderCurrentStep = () => {
    const stepProps = {
      profile,
      onUpdateProfile,
      onStepComplete: (completed: boolean) => updateStepCompletion(currentStepData.id, completed)
    }

    switch (currentStepData.id) {
      case 'personal_info':
        return <PersonalInfoStep {...stepProps} />
      case 'business_info':
        return <BusinessInfoStep {...stepProps} />
      case 'trades_skills':
        return <TradesSkillsStep {...stepProps} />
      case 'verification':
        return <VerificationStep {...stepProps} />
      case 'service_areas':
        return <ServiceAreasStep {...stepProps} />
      case 'pricing':
        return <PricingStep {...stepProps} />
      case 'availability':
        return <AvailabilityStep {...stepProps} />
      case 'portfolio':
        return <PortfolioStep {...stepProps} />
      default:
        return <div>Unknown step</div>
    }
  }

  const isCurrentStepComplete = currentStepData.completed
  const canProceed = isCurrentStepComplete || !currentStepData.required

  return (
    <div className="min-h-screen bg-canvas p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold">Trade Professional Onboarding</h1>
          <p className="text-muted-foreground">
            Complete your profile to start receiving job opportunities
          </p>
          
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Step Navigation */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  className={`
                    flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors
                    ${index === currentStep ? 'bg-primary/10 border border-primary/20' : ''}
                    ${index < currentStep ? 'opacity-75' : ''}
                  `}
                  onClick={() => setCurrentStep(index)}
                >
                  <div className={`
                    flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs
                    ${step.completed ? 'bg-green-500 text-white' : 
                      index === currentStep ? 'bg-primary text-primary-foreground' : 
                      'bg-muted text-muted-foreground'}
                  `}>
                    {step.completed ? <CheckCircle className="h-4 w-4" /> : index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{step.title}</div>
                    <div className="flex items-center gap-1">
                      {step.required && (
                        <Badge variant="outline" className="text-xs">Required</Badge>
                      )}
                      {step.completed && (
                        <Badge variant="secondary" className="text-xs">Complete</Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Current Step */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <span>Step {currentStep + 1}: {currentStepData.title}</span>
                  {currentStepData.required && (
                    <Badge variant="outline">Required</Badge>
                  )}
                </CardTitle>
                <CardDescription>{currentStepData.description}</CardDescription>
              </div>
              
              {currentStepData.completed ? (
                <CheckCircle className="h-8 w-8 text-green-500" />
              ) : currentStepData.required ? (
                <AlertCircle className="h-8 w-8 text-orange-500" />
              ) : (
                <Clock className="h-8 w-8 text-muted-foreground" />
              )}
            </div>
          </CardHeader>
          
          <CardContent>
            {renderCurrentStep()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          
          <div className="text-sm text-muted-foreground">
            Step {currentStep + 1} of {steps.length}
          </div>
          
          <Button
            onClick={handleNext}
            disabled={!canProceed || loading}
          >
            {currentStep === steps.length - 1 ? 'Complete Onboarding' : 'Next'}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}