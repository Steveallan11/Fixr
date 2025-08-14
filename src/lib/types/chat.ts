// Chat and conversation types for Fixr

export type UserRole = 'homeowner' | 'tenant' | 'landlord' | 'trade' | 'tradesperson' | 'supplier' | 'admin'

export type ChatState = 
  | 'welcome'
  | 'role_detected'
  | 'triage'
  | 'slot_filling'
  | 'price_estimate'
  | 'matches'
  | 'booking'
  | 'payment'
  | 'summary'
  | 'review_nudge'

export type MessageFrom = 'user' | 'assistant' | 'system'

export type TradeCategory = 
  | 'plumber'
  | 'electrician'
  | 'roofer'
  | 'heating'
  | 'gas'
  | 'drainage'
  | 'handyman'
  | 'glazing'
  | 'locksmith'
  | 'appliance'
  | 'painter'
  | 'gardener'

export type UrgencyLevel = 'emergency' | 'same_day' | 'standard'

export interface ChatMessage {
  id: string
  from: MessageFrom
  text: string
  timestamp: number
  chipsShown?: SmartChip[]
  attachments?: MediaAttachment[]
  entitiesExtracted?: Partial<JobEntities>
  metadata?: Record<string, unknown>
}

export interface SmartChip {
  id: string
  label: string
  value: string
  type?: 'quick_reply' | 'action' | 'selection'
  icon?: string
}

export interface MediaAttachment {
  id: string
  type: 'image' | 'video' | 'audio'
  url: string
  filename?: string
  caption?: string
  size?: number
}

export interface JobEntities {
  trade_category: TradeCategory
  urgency: UrgencyLevel
  location: {
    postcode: string
    address?: string
    lat?: number
    lng?: number
  }
  access: {
    someone_home: boolean
    key_safe?: boolean
    special_instructions?: string
  }
  symptoms: string
  media: MediaAttachment[]
  constraints: {
    earliest_time?: string
    budget_cap?: number
    pets?: boolean
    parking?: string
  }
  property_type: 'flat' | 'house' | 'commercial'
  floor?: number
  age_of_system?: number
  materials_needed?: string[]
  approval_required?: boolean
}

export interface PriceRange {
  min: number
  max: number
  explanation: string
  breakdown?: {
    labour: number
    materials: number
    fees: number
  }
  locked?: boolean
  flexible_discount?: number
}

export interface TriageOutput {
  trade_category: TradeCategory
  urgency: UrgencyLevel
  missing_slots: string[]
  followup_questions: string[]
  price_range: PriceRange
  entities: Partial<JobEntities>
  risk_flags: string[]
  confidence: number
}

export interface ConversationState {
  id: string
  userId: string
  role: UserRole
  currentState: ChatState
  entities: Partial<JobEntities>
  messages: ChatMessage[]
  startedAt: number
  lastActivity: number
  confidence?: {
    triage?: number
    entities?: number
  }
}

export interface ChatContextValue {
  conversation: ConversationState | null
  messages: ChatMessage[]
  isLoading: boolean
  sendMessage: (text: string, attachments?: MediaAttachment[]) => Promise<void>
  selectChip: (chip: SmartChip) => Promise<void>
  updateEntities: (entities: Partial<JobEntities>) => void
  transitionTo: (state: ChatState) => void
}