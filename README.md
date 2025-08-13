# Fixr - AI Trade Booking Assistant

A chat-first PWA for booking verified tradespeople with AI-powered conversation, entity extraction, and intelligent pricing.

## 🎯 **Real AI Integration Complete!**

### ✅ **What's New**

**🧠 OpenAI-Powered Intelligence**
- GPT-4o-mini for fast, accurate responses
- Real-time triage and trade categorization  
- Smart entity extraction from conversation
- Context-aware follow-up questions
- AI-powered pricing calculations

**🎯 Three Core AI Endpoints**
- `/api/ai/chat` - Main conversation intelligence
- `/api/ai/triage` - Issue classification & urgency detection
- `/api/ai/pricing` - Dynamic pricing based on complexity

**🔄 Intelligent State Management**
- Automatic conversation flow based on AI analysis
- Smart chip generation for user guidance
- Real-time entity extraction and validation
- Fallback handling when API unavailable

## 🚀 **Quick Start**

### Option 1: With Real AI (Recommended)
```bash
# 1. Get OpenAI API Key from https://platform.openai.com/api-keys
# 2. Create environment file
cp .env.local.example .env.local

# 3. Add your keys to .env.local
OPENAI_API_KEY=sk-your-key-here
NEXT_PUBLIC_OPENAI_ENABLED=true

# 4. Start development
npm run dev
```

### Option 2: Demo Mode (No API Key)
```bash
# Works immediately with simulated responses
npm run dev
```

## 📱 **Routes**

- **`/`** - Landing page (auto-redirects to chat)
- **`/chat`** - Main AI conversation interface  
- **`/dev`** - Integration setup & testing dashboard

## 🤖 **AI Capabilities**

### **Intelligent Triage**
```typescript
// Classifies trade issues from natural language
"My boiler is making weird noises" 
→ { trade_category: "heating", urgency: "same_day", confidence: 0.89 }
```

### **Smart Entity Extraction**
```typescript
// Pulls structured data from conversation
"I'm in SW1A 1AA, it's an emergency leak in my flat"
→ { 
  location: { postcode: "SW1A 1AA" },
  urgency: "emergency", 
  property_type: "flat",
  trade_category: "plumber"
}
```

### **Dynamic Pricing**
```typescript
// Context-aware pricing with transparent breakdown
pricing: {
  min_price: 180,
  max_price: 350,
  explanation: "Emergency plumbing call-out with potential pipe repair",
  breakdown: { labour: 200, materials: 80, callout: 50 }
}
```

## 🔧 **Technical Architecture**

**AI Service Layer** (`src/lib/ai/`)
- `openai.ts` - Core AI client with singleton pattern
- `schemas.ts` - Zod validation for AI responses
- `prompts.ts` - Optimized system prompts for UK trades

**State Management** (`src/lib/hooks/`)
- `useChatAI.ts` - AI-powered conversation hook
- Real-time entity extraction and state transitions
- Automatic fallback to demo mode without API key

**API Endpoints** (`src/app/api/ai/`)
- Type-safe request/response handling
- Comprehensive error handling and fallbacks
- Optimized for UK trade terminology

## 🎨 **Demo Conversation Flow**

```
User: "I have a water leak in my kitchen"
AI: "That sounds urgent! Is this an emergency or can it wait?"
[Chips: Emergency | Today | Few days OK]

User: [Selects "Emergency"]  
AI: "I'll find emergency plumbers near you. What's your postcode?"

User: "SW1A 1AA"
AI: "Emergency plumbing in Central London: £200-400. Finding available tradespeople..."
[Chips: Find tradespeople | Get detailed quote]
```

## 🛡️ **Error Handling**

- **No API Key**: Seamless fallback to demo mode
- **API Failure**: Graceful degradation with helpful messages  
- **Invalid Responses**: Schema validation with sensible defaults
- **Network Issues**: Retry logic with user feedback

## 🧪 **Testing & Development**

Visit `/dev` for:
- ✅ API connection status
- 🔧 Setup instructions  
- 🧪 Test AI endpoints
- 📊 Integration monitoring

## 🚀 **Performance**

- **First Load JS**: 154kB (optimized)
- **AI Response Time**: ~1-2 seconds
- **Build**: Clean compilation with zero errors
- **Mobile-First**: Responsive design with touch interactions

## 🎯 **Next Steps**

Ready for:
- 🔥 Firebase backend integration
- 💳 Stripe Connect payments  
- 🗺️ Google Maps/Places API
- 📱 PWA features (service worker, offline)
- 🔄 Real trade matching system

---

**🤖 This entire AI integration was built with Claude Code** - from intelligent prompts to error handling to seamless fallbacks. The conversation feels natural and human-like while extracting structured data behind the scenes.

**Ready to book real trades with AI! 🚀**