import { TradeProfile } from '@/lib/types/trades'

export const MOCK_TRADE_PROFILES: TradeProfile[] = [
  {
    uid: 'trade_001',
    email: 'john@londonplumbing.co.uk',
    phoneNumber: '+44 7700 900001',
    businessName: 'London Plumbing Experts',
    registrationNumber: '12345678',
    vatNumber: 'GB123456789',
    website: 'https://londonplumbing.co.uk',
    description: 'Professional plumbing services with 15+ years experience. Specializing in emergency repairs, boiler installation, and bathroom fitting.',
    establishedYear: 2008,
    employeeCount: '2-5',
    trades: ['plumber', 'heating'],
    skills: [
      {
        id: 'skill_001',
        category: 'plumber',
        name: 'Emergency leak repairs',
        experienceYears: 15,
        certified: true,
        certificationBody: 'City & Guilds',
        certificationNumber: 'CG12345'
      },
      {
        id: 'skill_002',
        category: 'heating',
        name: 'Boiler installation',
        experienceYears: 12,
        certified: true,
        certificationBody: 'Gas Safe',
        certificationNumber: 'GS67890'
      }
    ],
    verificationDocuments: [],
    serviceAreas: [
      {
        postcode: 'SW1A',
        maxDistance: 15,
        emergencyService: true,
        sameDayService: true,
        travelFee: 25
      },
      {
        postcode: 'SW1',
        maxDistance: 10,
        emergencyService: true,
        sameDayService: true,
        travelFee: 15
      }
    ],
    pricing: {
      calloutFee: { standard: 75, sameDay: 100, emergency: 150 },
      hourlyRate: { standard: 65, weekend: 80, evening: 75, emergency: 95 },
      minimumBooking: 1,
      materials: 'cost_plus_markup',
      materialMarkup: 25
    },
    availability: {
      workingHours: {
        monday: { enabled: true, start: '08:00', end: '18:00' },
        tuesday: { enabled: true, start: '08:00', end: '18:00' },
        wednesday: { enabled: true, start: '08:00', end: '18:00' },
        thursday: { enabled: true, start: '08:00', end: '18:00' },
        friday: { enabled: true, start: '08:00', end: '18:00' },
        saturday: { enabled: true, start: '09:00', end: '17:00' },
        sunday: { enabled: false, start: '09:00', end: '17:00' }
      },
      emergencyAvailable: true,
      sameDayBookings: true,
      advanceBookingDays: 60,
      holidayDates: []
    },
    portfolio: {
      photos: [
        'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=300&h=200&fit=crop'
      ],
      descriptions: [
        'Emergency burst pipe repair in Central London - completed within 2 hours',
        'Complete bathroom renovation with modern fixtures and underfloor heating'
      ],
      beforeAfter: []
    },
    reviews: { average: 4.8, count: 47, recent: [] },
    verification: {
      identity: true,
      insurance: true,
      qualifications: true,
      backgroundCheck: true,
      overallStatus: 'verified'
    },
    onboarding: {
      currentStep: 7,
      completed: true,
      steps: []
    },
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-12-01T15:30:00Z'
  },
  {
    uid: 'trade_002',
    email: 'sarah@quickfixelectrical.com',
    phoneNumber: '+44 7700 900002',
    businessName: 'QuickFix Electrical',
    description: 'Reliable electrical services for homes and businesses. NICEIC certified with 24/7 emergency call-out service.',
    establishedYear: 2015,
    employeeCount: '1',
    trades: ['electrician'],
    skills: [
      {
        id: 'skill_003',
        category: 'electrician',
        name: 'Electrical fault finding',
        experienceYears: 8,
        certified: true,
        certificationBody: 'NICEIC',
        certificationNumber: 'NIC54321'
      }
    ],
    verificationDocuments: [],
    serviceAreas: [
      {
        postcode: 'SW1',
        maxDistance: 12,
        emergencyService: true,
        sameDayService: true,
        travelFee: 20
      }
    ],
    pricing: {
      calloutFee: { standard: 60, sameDay: 85, emergency: 120 },
      hourlyRate: { standard: 55, weekend: 70, evening: 65, emergency: 85 },
      minimumBooking: 1,
      materials: 'cost_plus_markup',
      materialMarkup: 20
    },
    availability: {
      workingHours: {
        monday: { enabled: true, start: '07:00', end: '19:00' },
        tuesday: { enabled: true, start: '07:00', end: '19:00' },
        wednesday: { enabled: true, start: '07:00', end: '19:00' },
        thursday: { enabled: true, start: '07:00', end: '19:00' },
        friday: { enabled: true, start: '07:00', end: '19:00' },
        saturday: { enabled: true, start: '08:00', end: '16:00' },
        sunday: { enabled: false, start: '09:00', end: '17:00' }
      },
      emergencyAvailable: true,
      sameDayBookings: true,
      advanceBookingDays: 30,
      holidayDates: []
    },
    portfolio: {
      photos: [
        'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=300&h=200&fit=crop'
      ],
      descriptions: [
        'Consumer unit upgrade with smart home integration'
      ],
      beforeAfter: []
    },
    reviews: { average: 4.6, count: 23, recent: [] },
    verification: {
      identity: true,
      insurance: true,
      qualifications: true,
      backgroundCheck: false,
      overallStatus: 'verified'
    },
    onboarding: {
      currentStep: 7,
      completed: true,
      steps: []
    },
    status: 'active',
    createdAt: '2024-03-20T14:30:00Z',
    updatedAt: '2024-12-01T16:45:00Z'
  },
  {
    uid: 'trade_003',
    email: 'mike@reliablehandyman.co.uk',
    phoneNumber: '+44 7700 900003',
    businessName: 'Reliable Handyman Services',
    description: 'General handyman services for all your home maintenance needs. No job too small!',
    establishedYear: 2020,
    employeeCount: '1',
    trades: ['handyman', 'painter'],
    skills: [
      {
        id: 'skill_004',
        category: 'handyman',
        name: 'General repairs',
        experienceYears: 5,
        certified: false
      }
    ],
    verificationDocuments: [],
    serviceAreas: [
      {
        postcode: 'SW1',
        maxDistance: 8,
        emergencyService: false,
        sameDayService: true,
        travelFee: 10
      }
    ],
    pricing: {
      calloutFee: { standard: 40, sameDay: 60, emergency: 80 },
      hourlyRate: { standard: 35, weekend: 45, evening: 40, emergency: 55 },
      minimumBooking: 2,
      materials: 'quote_separately',
      materialMarkup: 15
    },
    availability: {
      workingHours: {
        monday: { enabled: true, start: '09:00', end: '17:00' },
        tuesday: { enabled: true, start: '09:00', end: '17:00' },
        wednesday: { enabled: true, start: '09:00', end: '17:00' },
        thursday: { enabled: true, start: '09:00', end: '17:00' },
        friday: { enabled: true, start: '09:00', end: '17:00' },
        saturday: { enabled: true, start: '10:00', end: '15:00' },
        sunday: { enabled: false, start: '10:00', end: '15:00' }
      },
      emergencyAvailable: false,
      sameDayBookings: true,
      advanceBookingDays: 21,
      holidayDates: []
    },
    portfolio: {
      photos: [],
      descriptions: [],
      beforeAfter: []
    },
    reviews: { average: 4.2, count: 8, recent: [] },
    verification: {
      identity: true,
      insurance: true,
      qualifications: false,
      backgroundCheck: false,
      overallStatus: 'partial'
    },
    onboarding: {
      currentStep: 7,
      completed: true,
      steps: []
    },
    status: 'active',
    createdAt: '2024-06-10T11:15:00Z',
    updatedAt: '2024-11-28T09:20:00Z'
  },
  {
    uid: 'trade_004',
    email: 'alex@premiumroofing.com',
    phoneNumber: '+44 7700 900004',
    businessName: 'Premium Roofing Solutions',
    description: 'Specialist roofing contractor with 20+ years experience. Emergency repairs and complete roof renovations.',
    establishedYear: 2003,
    employeeCount: '6-10',
    trades: ['roofer'],
    skills: [
      {
        id: 'skill_005',
        category: 'roofer',
        name: 'Emergency roof repairs',
        experienceYears: 20,
        certified: true,
        certificationBody: 'NFRC',
        certificationNumber: 'NFRC98765'
      }
    ],
    verificationDocuments: [],
    serviceAreas: [
      {
        postcode: 'SW1',
        maxDistance: 20,
        emergencyService: true,
        sameDayService: false,
        travelFee: 35
      }
    ],
    pricing: {
      calloutFee: { standard: 100, sameDay: 150, emergency: 200 },
      hourlyRate: { standard: 75, weekend: 90, evening: 85, emergency: 110 },
      minimumBooking: 2,
      materials: 'cost_plus_markup',
      materialMarkup: 30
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
      emergencyAvailable: true,
      sameDayBookings: false,
      advanceBookingDays: 14,
      holidayDates: []
    },
    portfolio: {
      photos: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1590846406192-0dbf289f8b64?w=300&h=200&fit=crop'
      ],
      descriptions: [
        'Emergency storm damage repair - tiles replaced and waterproofing restored',
        'Complete Victorian terrace roof renovation with period-appropriate materials'
      ],
      beforeAfter: []
    },
    reviews: { average: 4.9, count: 34, recent: [] },
    verification: {
      identity: true,
      insurance: true,
      qualifications: true,
      backgroundCheck: true,
      overallStatus: 'verified'
    },
    onboarding: {
      currentStep: 7,
      completed: true,
      steps: []
    },
    status: 'active',
    createdAt: '2024-02-08T08:45:00Z',
    updatedAt: '2024-12-01T12:15:00Z'
  }
]