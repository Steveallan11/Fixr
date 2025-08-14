export interface MatchCriteria {
  tradeCategory: string
  urgency: 'emergency' | 'same_day' | 'standard'
  location: {
    postcode: string
    coordinates?: { lat: number; lng: number }
  }
  budget: {
    min: number
    max: number
  }
  requirements: string[]
  timeSlot?: {
    preferredDate: string
    preferredTime: string
    flexible: boolean
  }
  customerPreferences: {
    verifiedOnly: boolean
    ratingMinimum: number
    maxDistance: number // miles
    emergencyRequired?: boolean
    sameDayRequired?: boolean
  }
}

export interface TradeMatch {
  tradeProfile: {
    uid: string
    businessName: string
    trades: string[]
    location: {
      postcode: string
      coordinates: { lat: number; lng: number }
    }
    verification: {
      overallStatus: 'verified' | 'partial' | 'pending'
      insurance: boolean
      qualifications: boolean
    }
    reviews: {
      average: number
      count: number
    }
    pricing: {
      calloutFee: { standard: number; sameDay: number; emergency: number }
      hourlyRate: { standard: number; weekend: number; evening: number; emergency: number }
      minimumBooking: number
    }
    availability: {
      emergencyAvailable: boolean
      sameDayBookings: boolean
      workingHours: Record<string, { enabled: boolean; start: string; end: string }>
    }
    portfolio: {
      photos: string[]
      descriptions: string[]
    }
  }
  matchScore: number
  distance: number // miles
  estimatedPrice: {
    min: number
    max: number
    breakdown: {
      callout: number
      labour: number
      materials?: number
      travel?: number
    }
  }
  availability: {
    canDoEmergency: boolean
    canDoSameDay: boolean
    nextAvailableSlot: string
    responseTime: string // e.g., "within 2 hours"
  }
  matchReasons: string[]
  warnings?: string[]
}

export interface MatchingResult {
  jobId: string
  matches: TradeMatch[]
  totalFound: number
  searchCriteria: MatchCriteria
  searchRadius: number
  timestamp: string
  noMatchReasons?: string[]
}

export interface MatchingFilters {
  verificationLevel: 'all' | 'verified' | 'insurance_only'
  priceRange: { min: number; max: number }
  rating: number
  distance: number
  availability: 'any' | 'same_day' | 'emergency'
  sortBy: 'relevance' | 'price' | 'distance' | 'rating' | 'response_time'
}

export interface NotificationPreferences {
  instantMatch: boolean
  emailNotifications: boolean
  smsNotifications: boolean
  pushNotifications: boolean
  quietHours: {
    enabled: boolean
    start: string
    end: string
  }
}

export interface JobAlert {
  id: string
  tradeUid: string
  jobId: string
  type: 'new_match' | 'urgent_job' | 'price_match' | 'location_match'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  title: string
  message: string
  jobSummary: {
    tradeCategory: string
    urgency: string
    location: string
    budget: string
    postedAt: string
  }
  sent: boolean
  sentAt?: string
  readAt?: string
  respondedAt?: string
  response?: 'interested' | 'quote_sent' | 'declined'
  createdAt: string
}

export const MATCH_SCORING_WEIGHTS = {
  TRADE_CATEGORY_EXACT: 30,      // Exact trade match
  TRADE_CATEGORY_RELATED: 15,    // Related trade skills
  VERIFICATION_STATUS: 20,        // Verified vs unverified
  DISTANCE: 15,                  // Geographic proximity
  RATING: 10,                    // Customer rating
  AVAILABILITY: 10,              // Availability match
  PRICE_COMPETITIVENESS: 5,      // Price within budget
  RESPONSE_TIME: 5,              // Historical response time
  PORTFOLIO_QUALITY: 5,          // Portfolio completeness
  EMERGENCY_CAPABILITY: 10,      // Emergency service if needed
  SAME_DAY_CAPABILITY: 5         // Same-day service if needed
} as const

export const MAX_SEARCH_RADIUS_MILES = 25
export const DEFAULT_SEARCH_RADIUS_MILES = 10
export const EMERGENCY_MAX_RADIUS_MILES = 15
export const MAX_MATCHES_RETURNED = 20