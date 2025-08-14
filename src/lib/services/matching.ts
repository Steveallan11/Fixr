import { 
  MatchCriteria, 
  TradeMatch, 
  MatchingResult, 
  JobAlert,
  MATCH_SCORING_WEIGHTS,
  MAX_SEARCH_RADIUS_MILES,
  DEFAULT_SEARCH_RADIUS_MILES,
  EMERGENCY_MAX_RADIUS_MILES,
  MAX_MATCHES_RETURNED
} from '@/lib/types/matching'
import { TradeProfile } from '@/lib/types/trades'
import { FirestoreService } from '@/lib/firebase/firestore'
import { collection, query, where, getDocs, limit, orderBy } from 'firebase/firestore'
import { db } from '@/lib/firebase/config'

export class MatchingService {
  /**
   * Find matching tradespeople for a job request
   */
  static async findMatches(criteria: MatchCriteria): Promise<MatchingResult> {
    const startTime = Date.now()
    const searchRadius = this.getSearchRadius(criteria.urgency)
    
    try {
      // Get all active tradespeople in the relevant trade category
      const tradespeople = await this.getEligibleTradespeople(criteria, searchRadius)
      
      // Score and rank matches
      const scoredMatches = await Promise.all(
        tradespeople.map(trader => this.scoreMatch(trader, criteria))
      )
      
      // Filter and sort matches
      const validMatches = scoredMatches
        .filter(match => match.matchScore > 0)
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, MAX_MATCHES_RETURNED)
      
      // Generate notifications for qualified tradespeople
      if (validMatches.length > 0) {
        await this.createJobAlerts(criteria, validMatches)
      }
      
      const result: MatchingResult = {
        jobId: criteria.timeSlot?.preferredDate || Date.now().toString(),
        matches: validMatches,
        totalFound: validMatches.length,
        searchCriteria: criteria,
        searchRadius,
        timestamp: new Date().toISOString(),
        noMatchReasons: validMatches.length === 0 ? this.getNoMatchReasons(criteria, tradespeople) : undefined
      }
      
      console.log(`Matching completed in ${Date.now() - startTime}ms: ${validMatches.length} matches found`)
      return result
      
    } catch (error) {
      console.error('Matching service error:', error)
      return {
        jobId: 'error',
        matches: [],
        totalFound: 0,
        searchCriteria: criteria,
        searchRadius,
        timestamp: new Date().toISOString(),
        noMatchReasons: ['Technical error occurred during matching']
      }
    }
  }
  
  /**
   * Get search radius based on urgency
   */
  private static getSearchRadius(urgency: string): number {
    switch (urgency) {
      case 'emergency':
        return EMERGENCY_MAX_RADIUS_MILES
      case 'same_day':
        return Math.min(DEFAULT_SEARCH_RADIUS_MILES + 5, MAX_SEARCH_RADIUS_MILES)
      default:
        return DEFAULT_SEARCH_RADIUS_MILES
    }
  }
  
  /**
   * Get eligible tradespeople from Firestore
   */
  private static async getEligibleTradespeople(
    criteria: MatchCriteria, 
    searchRadius: number
  ): Promise<TradeProfile[]> {
    try {
      const tradesRef = collection(db, 'trades')
      
      // Base query for active, verified tradespeople in the trade category
      const q = query(
        tradesRef,
        where('status', '==', 'active'),
        where('trades', 'array-contains', criteria.tradeCategory),
        limit(100) // Limit for performance
      )
      
      const snapshot = await getDocs(q)
      const tradespeople = snapshot.docs.map(doc => ({
        uid: doc.id,
        ...doc.data()
      })) as TradeProfile[]
      
      // Filter by location (simplified - in production, use geohashing)
      return tradespeople.filter(trader => {
        // Simple postcode area matching (first 2-3 characters)
        const customerArea = criteria.location.postcode.substring(0, 3).toUpperCase()
        const traderAreas = trader.serviceAreas?.map(area => 
          area.postcode.substring(0, 3).toUpperCase()
        ) || []
        
        return traderAreas.some(area => area === customerArea)
      })
      
    } catch (error) {
      console.error('Error fetching tradespeople:', error)
      return []
    }
  }
  
  /**
   * Score a tradesperson match against job criteria
   */
  private static async scoreMatch(trader: TradeProfile, criteria: MatchCriteria): Promise<TradeMatch> {
    let score = 0
    const matchReasons: string[] = []
    const warnings: string[] = []
    
    // 1. Trade category matching
    if (trader.trades.includes(criteria.tradeCategory)) {
      score += MATCH_SCORING_WEIGHTS.TRADE_CATEGORY_EXACT
      matchReasons.push(`Specializes in ${criteria.tradeCategory}`)
    }
    
    // 2. Verification status
    if (trader.verification?.overallStatus === 'verified') {
      score += MATCH_SCORING_WEIGHTS.VERIFICATION_STATUS
      matchReasons.push('Fully verified professional')
    } else if (trader.verification?.insurance) {
      score += MATCH_SCORING_WEIGHTS.VERIFICATION_STATUS / 2
      matchReasons.push('Insurance verified')
    } else {
      warnings.push('Verification pending')
    }
    
    // 3. Rating
    if (trader.reviews && trader.reviews.average >= 4.5) {
      score += MATCH_SCORING_WEIGHTS.RATING
      matchReasons.push(`Excellent rating (${trader.reviews.average}/5)`)
    } else if (trader.reviews && trader.reviews.average >= 4.0) {
      score += MATCH_SCORING_WEIGHTS.RATING * 0.7
    }
    
    // 4. Availability matching
    const availability = this.checkAvailability(trader, criteria)
    if (availability.canDoEmergency && criteria.urgency === 'emergency') {
      score += MATCH_SCORING_WEIGHTS.EMERGENCY_CAPABILITY
      matchReasons.push('Available for emergency calls')
    } else if (availability.canDoSameDay && criteria.urgency === 'same_day') {
      score += MATCH_SCORING_WEIGHTS.SAME_DAY_CAPABILITY
      matchReasons.push('Same-day service available')
    } else if (criteria.urgency === 'standard') {
      score += MATCH_SCORING_WEIGHTS.AVAILABILITY
    }
    
    // 5. Price competitiveness
    const pricing = this.calculatePricing(trader, criteria)
    if (pricing.min <= criteria.budget.max && pricing.max >= criteria.budget.min) {
      score += MATCH_SCORING_WEIGHTS.PRICE_COMPETITIVENESS
      matchReasons.push('Within budget range')
    } else if (pricing.min > criteria.budget.max) {
      warnings.push('May be above budget')
    }
    
    // 6. Portfolio quality
    if (trader.portfolio && trader.portfolio.photos.length >= 5) {
      score += MATCH_SCORING_WEIGHTS.PORTFOLIO_QUALITY
      matchReasons.push('Strong portfolio')
    }
    
    // 7. Distance (simplified - assume same area = close)
    const distance = this.calculateDistance(trader, criteria)
    if (distance <= 5) {
      score += MATCH_SCORING_WEIGHTS.DISTANCE
      matchReasons.push('Local to your area')
    } else if (distance <= 10) {
      score += MATCH_SCORING_WEIGHTS.DISTANCE * 0.7
    }
    
    return {
      tradeProfile: {
        uid: trader.uid,
        businessName: trader.businessName || 'Professional Tradesperson',
        trades: trader.trades,
        location: {
          postcode: trader.serviceAreas?.[0]?.postcode || 'N/A',
          coordinates: { lat: 51.5074, lng: -0.1278 } // Default to London
        },
        verification: trader.verification || {
          overallStatus: 'pending',
          insurance: false,
          qualifications: false
        },
        reviews: trader.reviews || { average: 0, count: 0 },
        pricing: trader.pricing || {
          calloutFee: { standard: 50, sameDay: 75, emergency: 100 },
          hourlyRate: { standard: 45, weekend: 55, evening: 55, emergency: 75 },
          minimumBooking: 1
        },
        availability: trader.availability || {
          emergencyAvailable: false,
          sameDayBookings: false,
          workingHours: {}
        },
        portfolio: trader.portfolio || { photos: [], descriptions: [] }
      },
      matchScore: score,
      distance,
      estimatedPrice: pricing,
      availability,
      matchReasons,
      warnings: warnings.length > 0 ? warnings : undefined
    }
  }
  
  /**
   * Check tradesperson availability
   */
  private static checkAvailability(trader: TradeProfile, criteria: MatchCriteria) {
    const canDoEmergency = trader.availability?.emergencyAvailable || false
    const canDoSameDay = trader.availability?.sameDayBookings || false
    
    // Simplified availability check
    let nextAvailableSlot = 'Today'
    let responseTime = 'within 4 hours'
    
    if (criteria.urgency === 'emergency' && canDoEmergency) {
      responseTime = 'within 2 hours'
      nextAvailableSlot = 'Immediately'
    } else if (criteria.urgency === 'same_day' && canDoSameDay) {
      responseTime = 'within 1 hour'
      nextAvailableSlot = 'Today'
    } else {
      nextAvailableSlot = 'Tomorrow'
      responseTime = 'within 24 hours'
    }
    
    return {
      canDoEmergency,
      canDoSameDay,
      nextAvailableSlot,
      responseTime
    }
  }
  
  /**
   * Calculate estimated pricing
   */
  private static calculatePricing(trader: TradeProfile, criteria: MatchCriteria) {
    const pricing = trader.pricing
    if (!pricing) {
      return { min: 100, max: 300, breakdown: { callout: 50, labour: 200 } }
    }
    
    let calloutFee = pricing.calloutFee.standard
    let hourlyRate = pricing.hourlyRate.standard
    
    // Adjust for urgency
    if (criteria.urgency === 'emergency') {
      calloutFee = pricing.calloutFee.emergency || calloutFee * 2
      hourlyRate = pricing.hourlyRate.emergency || hourlyRate * 1.5
    } else if (criteria.urgency === 'same_day') {
      calloutFee = pricing.calloutFee.sameDay || calloutFee * 1.5
      hourlyRate = pricing.hourlyRate.weekend || hourlyRate * 1.2
    }
    
    const minimumHours = pricing.minimumBooking || 1
    const estimatedHours = Math.max(minimumHours, 2) // Assume 2-hour job
    
    const labour = hourlyRate * estimatedHours
    const travel = this.calculateTravelFee(trader, criteria)
    
    return {
      min: calloutFee + (hourlyRate * minimumHours) + travel,
      max: calloutFee + (hourlyRate * (estimatedHours + 1)) + travel,
      breakdown: {
        callout: calloutFee,
        labour,
        travel: travel > 0 ? travel : undefined
      }
    }
  }
  
  /**
   * Calculate distance (simplified)
   */
  private static calculateDistance(trader: TradeProfile, criteria: MatchCriteria): number {
    // Simplified distance calculation based on postcode area
    const customerArea = criteria.location.postcode.substring(0, 2).toUpperCase()
    const traderArea = trader.serviceAreas?.[0]?.postcode.substring(0, 2).toUpperCase()
    
    if (customerArea === traderArea) {
      return Math.random() * 5 // 0-5 miles if same area
    } else {
      return 5 + Math.random() * 10 // 5-15 miles if different area
    }
  }
  
  /**
   * Calculate travel fee
   */
  private static calculateTravelFee(trader: TradeProfile, criteria: MatchCriteria): number {
    const distance = this.calculateDistance(trader, criteria)
    const serviceArea = trader.serviceAreas?.[0]
    
    if (serviceArea && serviceArea.travelFee && distance > 5) {
      return serviceArea.travelFee
    }
    
    return 0
  }
  
  /**
   * Create job alerts for matched tradespeople
   */
  private static async createJobAlerts(criteria: MatchCriteria, matches: TradeMatch[]): Promise<void> {
    const alerts: JobAlert[] = matches.slice(0, 10).map((match, index) => ({
      id: `alert_${Date.now()}_${index}`,
      tradeUid: match.tradeProfile.uid,
      jobId: criteria.timeSlot?.preferredDate || Date.now().toString(),
      type: criteria.urgency === 'emergency' ? 'urgent_job' : 'new_match',
      priority: criteria.urgency === 'emergency' ? 'urgent' : 
                criteria.urgency === 'same_day' ? 'high' : 'medium',
      title: `New ${criteria.tradeCategory} job in ${criteria.location.postcode}`,
      message: `${criteria.urgency} job available. Budget: £${criteria.budget.min}-${criteria.budget.max}`,
      jobSummary: {
        tradeCategory: criteria.tradeCategory,
        urgency: criteria.urgency,
        location: criteria.location.postcode,
        budget: `£${criteria.budget.min}-${criteria.budget.max}`,
        postedAt: new Date().toISOString()
      },
      sent: false,
      createdAt: new Date().toISOString()
    }))
    
    // In a real implementation, save alerts to Firestore and trigger notifications
    console.log(`Created ${alerts.length} job alerts for new ${criteria.tradeCategory} job`)
  }
  
  /**
   * Get reasons why no matches were found
   */
  private static getNoMatchReasons(criteria: MatchCriteria, availableTradespeople: TradeProfile[]): string[] {
    const reasons: string[] = []
    
    if (availableTradespeople.length === 0) {
      reasons.push(`No active ${criteria.tradeCategory} professionals found in ${criteria.location.postcode}`)
    }
    
    if (criteria.urgency === 'emergency') {
      reasons.push('No emergency service providers available in your area')
    }
    
    if (criteria.budget.max < 100) {
      reasons.push('Budget may be too low for quality professional services')
    }
    
    if (criteria.customerPreferences.verifiedOnly) {
      reasons.push('No fully verified professionals available - try expanding to insurance-verified')
    }
    
    return reasons
  }
  
  /**
   * Get job alerts for a tradesperson
   */
  static async getJobAlertsForTrade(tradeUid: string, limit = 20): Promise<JobAlert[]> {
    // In a real implementation, query Firestore for job alerts
    // For now, return mock data
    return []
  }
  
  /**
   * Mark job alert as read
   */
  static async markAlertAsRead(alertId: string, tradeUid: string): Promise<void> {
    // Implementation for marking alerts as read
    console.log(`Alert ${alertId} marked as read by ${tradeUid}`)
  }
  
  /**
   * Respond to job alert
   */
  static async respondToJobAlert(
    alertId: string, 
    tradeUid: string, 
    response: 'interested' | 'quote_sent' | 'declined'
  ): Promise<void> {
    // Implementation for responding to job alerts
    console.log(`Trade ${tradeUid} responded ${response} to alert ${alertId}`)
  }
}