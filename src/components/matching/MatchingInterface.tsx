'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Search, 
  MapPin, 
  Clock, 
  Star, 
  Shield, 
  PoundSterling, 
  Phone, 
  MessageSquare,
  Loader2,
  AlertCircle,
  CheckCircle,
  Users
} from 'lucide-react'
import { MatchCriteria, TradeMatch, MatchingResult } from '@/lib/types/matching'
import { MatchingService } from '@/lib/services/matching'
import { TRADE_CATEGORIES } from '@/lib/types/trades'

interface MatchingInterfaceProps {
  onJobPost?: (jobData: any) => void
}

export function MatchingInterface({ onJobPost }: MatchingInterfaceProps) {
  const [searchCriteria, setSearchCriteria] = useState<MatchCriteria>({
    tradeCategory: '',
    urgency: 'standard',
    location: { postcode: '' },
    budget: { min: 100, max: 500 },
    requirements: [],
    customerPreferences: {
      verifiedOnly: false,
      ratingMinimum: 3.0,
      maxDistance: 10
    }
  })
  
  const [matchingResult, setMatchingResult] = useState<MatchingResult | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [selectedMatch, setSelectedMatch] = useState<TradeMatch | null>(null)

  const handleSearch = async () => {
    if (!searchCriteria.tradeCategory || !searchCriteria.location.postcode) {
      return
    }

    setIsSearching(true)
    setMatchingResult(null)
    
    try {
      const result = await MatchingService.findMatches(searchCriteria)
      setMatchingResult(result)
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsSearching(false)
    }
  }

  const handleBookTrade = (match: TradeMatch) => {
    setSelectedMatch(match)
    // In a real app, this would open a booking flow
    console.log('Booking trade:', match.tradeProfile.businessName)
  }

  const handleContactTrade = (match: TradeMatch) => {
    // In a real app, this would open chat or call
    console.log('Contacting trade:', match.tradeProfile.businessName)
  }

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Find Tradespeople
          </CardTitle>
          <CardDescription>
            Search for qualified professionals in your area
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Trade Category *</Label>
              <Select
                value={searchCriteria.tradeCategory}
                onValueChange={(value) => setSearchCriteria({
                  ...searchCriteria,
                  tradeCategory: value
                })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select trade" />
                </SelectTrigger>
                <SelectContent>
                  {TRADE_CATEGORIES.map(trade => (
                    <SelectItem key={trade.id} value={trade.id}>
                      {trade.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Urgency</Label>
              <Select
                value={searchCriteria.urgency}
                onValueChange={(value) => setSearchCriteria({
                  ...searchCriteria,
                  urgency: value as any
                })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard (within week)</SelectItem>
                  <SelectItem value="same_day">Same Day</SelectItem>
                  <SelectItem value="emergency">Emergency (ASAP)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Your Postcode *</Label>
              <Input
                value={searchCriteria.location.postcode}
                onChange={(e) => setSearchCriteria({
                  ...searchCriteria,
                  location: { ...searchCriteria.location, postcode: e.target.value.toUpperCase() }
                })}
                placeholder="SW1A 1AA"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Budget Range: £{searchCriteria.budget.min} - £{searchCriteria.budget.max}</Label>
              <div className="px-3">
                <Slider
                  value={[searchCriteria.budget.min, searchCriteria.budget.max]}
                  onValueChange={([min, max]) => setSearchCriteria({
                    ...searchCriteria,
                    budget: { min, max }
                  })}
                  min={50}
                  max={1000}
                  step={25}
                  className="w-full"
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={searchCriteria.customerPreferences.verifiedOnly}
                  onCheckedChange={(checked) => setSearchCriteria({
                    ...searchCriteria,
                    customerPreferences: {
                      ...searchCriteria.customerPreferences,
                      verifiedOnly: !!checked
                    }
                  })}
                />
                <Label>Verified professionals only</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Label className="text-sm">Min rating:</Label>
                <Select
                  value={searchCriteria.customerPreferences.ratingMinimum.toString()}
                  onValueChange={(value) => setSearchCriteria({
                    ...searchCriteria,
                    customerPreferences: {
                      ...searchCriteria.customerPreferences,
                      ratingMinimum: parseFloat(value)
                    }
                  })}
                >
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3.0">3.0+</SelectItem>
                    <SelectItem value="4.0">4.0+</SelectItem>
                    <SelectItem value="4.5">4.5+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          <Button 
            onClick={handleSearch}
            disabled={!searchCriteria.tradeCategory || !searchCriteria.location.postcode || isSearching}
            className="w-full"
          >
            {isSearching ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Search className="h-4 w-4 mr-2" />
                Find Tradespeople
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Search Results */}
      {matchingResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Search Results</span>
              <Badge variant="secondary">
                {matchingResult.totalFound} match{matchingResult.totalFound !== 1 ? 'es' : ''}
              </Badge>
            </CardTitle>
            <CardDescription>
              Found {matchingResult.totalFound} qualified {searchCriteria.tradeCategory}s 
              in {searchCriteria.location.postcode} area
            </CardDescription>
          </CardHeader>
          <CardContent>
            {matchingResult.matches.length > 0 ? (
              <div className="space-y-4">
                {matchingResult.matches.map((match, index) => (
                  <div key={match.tradeProfile.uid} className="border rounded-lg p-4 hover:border-primary/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{match.tradeProfile.businessName}</h3>
                          {match.tradeProfile.verification.overallStatus === 'verified' && (
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              <Shield className="h-3 w-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                          {match.tradeProfile.reviews.count > 0 && (
                            <Badge variant="outline">
                              <Star className="h-3 w-3 mr-1 fill-current" />
                              {match.tradeProfile.reviews.average.toFixed(1)}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            {match.distance.toFixed(1)} miles away
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            {match.availability.responseTime}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <PoundSterling className="h-4 w-4" />
                            £{match.estimatedPrice.min}-{match.estimatedPrice.max}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-1 mb-3">
                          {match.matchReasons.slice(0, 3).map((reason, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {reason}
                            </Badge>
                          ))}
                        </div>
                        
                        {match.warnings && match.warnings.length > 0 && (
                          <div className="flex items-center gap-1 text-sm text-orange-600 mb-2">
                            <AlertCircle className="h-4 w-4" />
                            {match.warnings[0]}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-col gap-2 ml-4">
                        <Button
                          size="sm"
                          onClick={() => handleBookTrade(match)}
                        >
                          Book Now
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleContactTrade(match)}
                        >
                          <MessageSquare className="h-4 w-4 mr-1" />
                          Contact
                        </Button>
                      </div>
                    </div>
                    
                    {/* Expanded Details */}
                    {selectedMatch?.tradeProfile.uid === match.tradeProfile.uid && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium mb-2">Pricing Breakdown</h4>
                            <div className="text-sm space-y-1">
                              <div className="flex justify-between">
                                <span>Call-out fee:</span>
                                <span>£{match.estimatedPrice.breakdown.callout}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Labour (2 hours):</span>
                                <span>£{match.estimatedPrice.breakdown.labour}</span>
                              </div>
                              {match.estimatedPrice.breakdown.travel && (
                                <div className="flex justify-between">
                                  <span>Travel fee:</span>
                                  <span>£{match.estimatedPrice.breakdown.travel}</span>
                                </div>
                              )}
                              <div className="flex justify-between font-medium border-t pt-1">
                                <span>Total estimate:</span>
                                <span>£{match.estimatedPrice.min}-{match.estimatedPrice.max}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-medium mb-2">Availability</h4>
                            <div className="text-sm space-y-1">
                              <div className="flex items-center gap-2">
                                {match.availability.canDoEmergency ? (
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                ) : (
                                  <AlertCircle className="h-4 w-4 text-gray-400" />
                                )}
                                <span>Emergency service</span>
                              </div>
                              <div className="flex items-center gap-2">
                                {match.availability.canDoSameDay ? (
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                ) : (
                                  <AlertCircle className="h-4 w-4 text-gray-400" />
                                )}
                                <span>Same-day booking</span>
                              </div>
                              <div className="mt-2">
                                <span className="text-muted-foreground">Next available: </span>
                                <span className="font-medium">{match.availability.nextAvailableSlot}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium mb-2">No matches found</h3>
                {matchingResult.noMatchReasons && (
                  <div className="text-sm text-muted-foreground space-y-1">
                    {matchingResult.noMatchReasons.map((reason, index) => (
                      <div key={index}>• {reason}</div>
                    ))}
                  </div>
                )}
                <div className="mt-4 space-y-2">
                  <p className="text-sm text-muted-foreground">Try adjusting your search:</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Button size="sm" variant="outline" onClick={() => setSearchCriteria({
                      ...searchCriteria,
                      customerPreferences: { ...searchCriteria.customerPreferences, verifiedOnly: false }
                    })}>
                      Include unverified
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setSearchCriteria({
                      ...searchCriteria,
                      budget: { min: searchCriteria.budget.min, max: searchCriteria.budget.max + 200 }
                    })}>
                      Increase budget
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setSearchCriteria({
                      ...searchCriteria,
                      urgency: 'standard'
                    })}>
                      Standard timing
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}