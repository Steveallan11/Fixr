import { TradeCategory } from '@/lib/types/chat'

export const TRADE_CATEGORIES: Record<TradeCategory, { label: string; icon: string; keywords: string[] }> = {
  plumber: {
    label: 'Plumbing',
    icon: '🔧',
    keywords: ['leak', 'pipe', 'tap', 'toilet', 'boiler', 'water', 'drain', 'blockage', 'pressure']
  },
  electrician: {
    label: 'Electrical',
    icon: '⚡',
    keywords: ['power', 'electric', 'socket', 'light', 'fuse', 'trip', 'RCD', 'wiring', 'circuit']
  },
  roofer: {
    label: 'Roofing',
    icon: '🏠',
    keywords: ['roof', 'tile', 'slate', 'gutter', 'leak', 'chimney', 'felt', 'ridge', 'flashing']
  },
  heating: {
    label: 'Heating',
    icon: '🔥',
    keywords: ['heating', 'radiator', 'boiler', 'thermostat', 'central heating', 'hot water', 'cold']
  },
  gas: {
    label: 'Gas',
    icon: '🔥',
    keywords: ['gas', 'boiler', 'cooker', 'hob', 'gas safe', 'smell', 'emergency', 'pilot light']
  },
  drainage: {
    label: 'Drainage',
    icon: '🚿',
    keywords: ['drain', 'blocked', 'sewer', 'manhole', 'overflow', 'sewage', 'outside drain']
  },
  handyman: {
    label: 'General Handyman',
    icon: '🔨',
    keywords: ['fix', 'repair', 'broken', 'door', 'window', 'shelf', 'general', 'maintenance']
  },
  glazing: {
    label: 'Glazing',
    icon: '🪟',
    keywords: ['window', 'glass', 'double glazing', 'broken', 'misted', 'seal', 'pane']
  },
  locksmith: {
    label: 'Locksmith',
    icon: '🔑',
    keywords: ['lock', 'key', 'locked out', 'door', 'security', 'barrel', 'handle', 'stuck']
  },
  appliance: {
    label: 'Appliance Repair',
    icon: '📱',
    keywords: ['washing machine', 'dishwasher', 'oven', 'fridge', 'appliance', 'not working']
  },
  painter: {
    label: 'Painting & Decorating',
    icon: '🎨',
    keywords: ['paint', 'decorating', 'wallpaper', 'ceiling', 'wall', 'brush', 'colour']
  },
  gardener: {
    label: 'Garden Services',
    icon: '🌱',
    keywords: ['garden', 'grass', 'hedge', 'tree', 'lawn', 'patio', 'fence', 'landscaping']
  }
}

export const URGENCY_LEVELS = {
  emergency: {
    label: 'Emergency',
    description: 'Immediate attention required (gas leak, no heating, major water leak)',
    multiplier: 1.4,
    icon: '🚨',
    color: 'text-red-600'
  },
  same_day: {
    label: 'Same Day',
    description: 'Needs fixing today',
    multiplier: 1.2,
    icon: '⚡',
    color: 'text-orange-600'
  },
  standard: {
    label: 'Standard',
    description: 'Can wait a few days',
    multiplier: 1.0,
    icon: '📅',
    color: 'text-blue-600'
  }
}

export const QUICK_RESPONSES = {
  welcome: [
    { id: 'leak', label: 'Water leak', value: 'I have a water leak' },
    { id: 'electric', label: 'Electrical issue', value: 'Electrical problem' },
    { id: 'heating', label: 'No heating', value: 'Heating not working' },
    { id: 'emergency', label: 'Emergency', value: 'This is an emergency' }
  ],
  urgency: [
    { id: 'emergency', label: 'Emergency', value: 'emergency' },
    { id: 'today', label: 'Today', value: 'same_day' },
    { id: 'standard', label: 'Few days is fine', value: 'standard' }
  ],
  access: [
    { id: 'someone_home', label: 'Someone will be home', value: 'yes' },
    { id: 'key_safe', label: 'Key safe available', value: 'key_safe' },
    { id: 'no_access', label: 'Need to arrange access', value: 'no' }
  ],
  confirmation: [
    { id: 'yes', label: 'Yes', value: 'yes' },
    { id: 'no', label: 'No', value: 'no' },
    { id: 'not_sure', label: 'Not sure', value: 'not_sure' }
  ]
}