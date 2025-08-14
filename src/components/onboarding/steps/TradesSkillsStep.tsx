'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, X, Wrench, Award } from 'lucide-react'
import { TradeProfile, TradeSkill, TRADE_CATEGORIES } from '@/lib/types/trades'

interface TradesSkillsStepProps {
  profile: Partial<TradeProfile>
  onUpdateProfile: (updates: Partial<TradeProfile>) => Promise<void>
  onStepComplete: (completed: boolean) => void
}

export function TradesSkillsStep({ profile, onUpdateProfile, onStepComplete }: TradesSkillsStepProps) {
  const [selectedTrades, setSelectedTrades] = useState<string[]>(profile.trades || [])
  const [skills, setSkills] = useState<TradeSkill[]>(profile.skills || [])
  const [newSkill, setNewSkill] = useState({
    category: '',
    name: '',
    experienceYears: 1,
    certified: false,
    certificationBody: '',
    certificationNumber: ''
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    // Check if step is complete
    const isComplete = selectedTrades.length > 0 && skills.length > 0

    onStepComplete(!!isComplete)
  }, [selectedTrades, skills, onStepComplete])

  const handleTradeToggle = (tradeId: string) => {
    const updated = selectedTrades.includes(tradeId)
      ? selectedTrades.filter(id => id !== tradeId)
      : [...selectedTrades, tradeId]
    
    setSelectedTrades(updated)
  }

  const handleAddSkill = () => {
    if (newSkill.category && newSkill.name) {
      const skill: TradeSkill = {
        id: Date.now().toString(),
        ...newSkill
      }
      setSkills([...skills, skill])
      setNewSkill({
        category: '',
        name: '',
        experienceYears: 1,
        certified: false,
        certificationBody: '',
        certificationNumber: ''
      })
    }
  }

  const handleRemoveSkill = (skillId: string) => {
    setSkills(skills.filter(s => s.id !== skillId))
  }

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await onUpdateProfile({
        trades: selectedTrades,
        skills: skills
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Trade Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            Trade Categories
          </CardTitle>
          <CardDescription>
            Select all trade categories you work in
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TRADE_CATEGORIES.map((trade) => (
              <div
                key={trade.id}
                className={`
                  border rounded-lg p-4 cursor-pointer transition-all
                  ${selectedTrades.includes(trade.id) 
                    ? 'border-primary bg-primary/5' 
                    : 'border-muted hover:border-primary/50'
                  }
                `}
                onClick={() => handleTradeToggle(trade.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium">{trade.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {trade.description}
                    </p>
                  </div>
                  <Checkbox 
                    checked={selectedTrades.includes(trade.id)}
                    onChange={() => handleTradeToggle(trade.id)}
                  />
                </div>
              </div>
            ))}
          </div>
          
          {selectedTrades.length > 0 && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="font-medium text-green-800 mb-2">Selected Trades:</div>
              <div className="flex flex-wrap gap-2">
                {selectedTrades.map(tradeId => {
                  const trade = TRADE_CATEGORIES.find(t => t.id === tradeId)
                  return (
                    <Badge key={tradeId} variant="secondary">
                      {trade?.name}
                    </Badge>
                  )
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Skills & Experience */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Award className="h-5 w-5" />
            Skills & Experience
          </CardTitle>
          <CardDescription>
            Add specific skills and certifications within your trades
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Existing Skills */}
          {skills.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-medium">Your Skills</h3>
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{skill.name}</span>
                      <Badge variant="outline">{skill.category}</Badge>
                      {skill.certified && (
                        <Badge variant="secondary">Certified</Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {skill.experienceYears} years experience
                      {skill.certified && ` • ${skill.certificationBody}`}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveSkill(skill.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Add New Skill */}
          <div className="border rounded-lg p-4 space-y-4">
            <h3 className="font-medium">Add Skill</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Trade Category *</Label>
                <Select
                  value={newSkill.category}
                  onValueChange={(value) => setNewSkill({ ...newSkill, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedTrades.map(tradeId => {
                      const trade = TRADE_CATEGORIES.find(t => t.id === tradeId)
                      return (
                        <SelectItem key={tradeId} value={tradeId}>
                          {trade?.name}
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Skill Name *</Label>
                <Input
                  value={newSkill.name}
                  onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                  placeholder="e.g., Boiler installation, Rewiring, etc."
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Years of Experience</Label>
                <Select
                  value={newSkill.experienceYears.toString()}
                  onValueChange={(value) => setNewSkill({ ...newSkill, experienceYears: parseInt(value) })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 30 }, (_, i) => i + 1).map(years => (
                      <SelectItem key={years} value={years.toString()}>
                        {years} year{years !== 1 ? 's' : ''}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="certified"
                    checked={newSkill.certified}
                    onCheckedChange={(checked) => setNewSkill({ ...newSkill, certified: !!checked })}
                  />
                  <Label htmlFor="certified">I have certification for this skill</Label>
                </div>
              </div>
            </div>
            
            {newSkill.certified && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Certification Body</Label>
                  <Input
                    value={newSkill.certificationBody}
                    onChange={(e) => setNewSkill({ ...newSkill, certificationBody: e.target.value })}
                    placeholder="e.g., City & Guilds, NICEIC"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Certification Number</Label>
                  <Input
                    value={newSkill.certificationNumber}
                    onChange={(e) => setNewSkill({ ...newSkill, certificationNumber: e.target.value })}
                    placeholder="Certificate reference number"
                  />
                </div>
              </div>
            )}
            
            <Button 
              onClick={handleAddSkill}
              disabled={!newSkill.category || !newSkill.name}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Skill
            </Button>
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