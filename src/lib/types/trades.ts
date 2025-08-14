export interface TradeOnboardingStep {
  id: string
  title: string
  description: string
  required: boolean
  completed: boolean
}

export interface BusinessInfo {
  businessName: string
  registrationNumber?: string
  vatNumber?: string
  website?: string
  description: string
  establishedYear: number
  employeeCount: '1' | '2-5' | '6-10' | '11-25' | '25+'
}

export interface TradeSkill {
  id: string
  category: string
  name: string
  experienceYears: number
  certified: boolean
  certificationBody?: string
  certificationNumber?: string
  expiryDate?: string
}

export interface VerificationDocument {
  id: string
  type: 'identity' | 'insurance' | 'qualification' | 'gas_safe' | 'electrical' | 'other'
  name: string
  number?: string
  issuer: string
  expiryDate?: string
  status: 'pending' | 'verified' | 'rejected'
  uploadedAt: string
  fileUrl?: string
  rejectionReason?: string
}

export interface ServiceArea {
  postcode: string
  maxDistance: number // miles
  emergencyService: boolean
  sameDayService: boolean
  travelFee?: number
}

export interface PricingStructure {
  calloutFee: {
    standard: number
    sameDay: number
    emergency: number
  }
  hourlyRate: {
    standard: number
    weekend: number
    evening: number
    emergency: number
  }
  minimumBooking: number // hours
  materials: 'cost_plus_markup' | 'quote_separately' | 'included'
  materialMarkup?: number // percentage
}

export interface Availability {
  workingHours: {
    [day: string]: {
      enabled: boolean
      start: string
      end: string
    }
  }
  emergencyAvailable: boolean
  sameDayBookings: boolean
  advanceBookingDays: number
  holidayDates: string[]
}

export interface TradeProfile extends BusinessInfo {
  uid: string
  email: string
  phoneNumber: string
  trades: string[]
  skills: TradeSkill[]
  verificationDocuments: VerificationDocument[]
  serviceAreas: ServiceArea[]
  pricing: PricingStructure
  availability: Availability
  portfolio: {
    photos: string[]
    descriptions: string[]
    beforeAfter: Array<{
      before: string
      after: string
      description: string
    }>
  }
  reviews: {
    average: number
    count: number
    recent: Array<{
      id: string
      rating: number
      comment: string
      jobType: string
      date: string
      customerName: string
    }>
  }
  verification: {
    identity: boolean
    insurance: boolean
    qualifications: boolean
    backgroundCheck: boolean
    overallStatus: 'pending' | 'partial' | 'verified' | 'suspended'
  }
  onboarding: {
    currentStep: number
    completed: boolean
    steps: TradeOnboardingStep[]
  }
  status: 'onboarding' | 'active' | 'suspended' | 'inactive'
  createdAt: string
  updatedAt: string
}

export const TRADE_CATEGORIES = [
  { id: 'plumber', name: 'Plumber', description: 'Plumbing installation, repair and maintenance' },
  { id: 'electrician', name: 'Electrician', description: 'Electrical installation and repair' },
  { id: 'heating', name: 'Heating Engineer', description: 'Boiler and heating system specialist' },
  { id: 'gas', name: 'Gas Engineer', description: 'Gas appliance installation and safety' },
  { id: 'roofer', name: 'Roofer', description: 'Roof repair and installation' },
  { id: 'builder', name: 'Builder', description: 'General building and construction' },
  { id: 'painter', name: 'Painter & Decorator', description: 'Interior and exterior decoration' },
  { id: 'glazing', name: 'Glazier', description: 'Window and glass installation' },
  { id: 'locksmith', name: 'Locksmith', description: 'Lock installation and security' },
  { id: 'drainage', name: 'Drainage Specialist', description: 'Drain cleaning and repair' },
  { id: 'appliance', name: 'Appliance Repair', description: 'White goods and appliance repair' },
  { id: 'handyman', name: 'Handyman', description: 'General maintenance and odd jobs' }
] as const

export const ONBOARDING_STEPS: TradeOnboardingStep[] = [
  {
    id: 'personal_info',
    title: 'Personal Information',
    description: 'Basic contact details and identity verification',
    required: true,
    completed: false
  },
  {
    id: 'business_info',
    title: 'Business Details',
    description: 'Your business information and registration',
    required: true,
    completed: false
  },
  {
    id: 'trades_skills',
    title: 'Trades & Skills',
    description: 'Select your trade categories and skill levels',
    required: true,
    completed: false
  },
  {
    id: 'verification',
    title: 'Verification Documents',
    description: 'Upload insurance, qualifications and certifications',
    required: true,
    completed: false
  },
  {
    id: 'service_areas',
    title: 'Service Areas',
    description: 'Where you work and travel policies',
    required: true,
    completed: false
  },
  {
    id: 'pricing',
    title: 'Pricing Structure',
    description: 'Set your rates and pricing policies',
    required: true,
    completed: false
  },
  {
    id: 'availability',
    title: 'Availability',
    description: 'Working hours and booking preferences',
    required: true,
    completed: false
  },
  {
    id: 'portfolio',
    title: 'Portfolio',
    description: 'Showcase your work with photos and descriptions',
    required: false,
    completed: false
  }
]