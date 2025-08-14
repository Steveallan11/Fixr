'use client'

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  DocumentReference,
  QuerySnapshot,
  DocumentSnapshot
} from 'firebase/firestore'
import { db } from './config'

// Firestore types
export interface UserProfile {
  uid: string
  email: string
  displayName: string | null
  photoURL: string | null
  phoneNumber: string | null
  role: 'homeowner' | 'tradesperson' | 'admin'
  location?: {
    postcode: string
    address: string
    coordinates: { lat: number; lng: number }
  }
  preferences?: {
    notifications: boolean
    marketing: boolean
    language: string
  }
  createdAt: Timestamp
  updatedAt: Timestamp
  isVerified: boolean
}

export interface Job {
  id?: string
  userId: string
  title: string
  description: string
  tradeCategory: string
  urgency: 'emergency' | 'same_day' | 'standard'
  status: 'draft' | 'posted' | 'matched' | 'in_progress' | 'completed' | 'cancelled'
  location: {
    postcode: string
    address: string
    coordinates: { lat: number; lng: number }
  }
  budget: {
    min: number
    max: number
    currency: 'GBP'
  }
  requirements: string[]
  photos: string[]
  availableSlots: {
    start: Timestamp
    end: Timestamp
    flexible: boolean
  }[]
  createdAt: Timestamp
  updatedAt: Timestamp
  aiAnalysis?: {
    entities: Record<string, any>
    confidence: number
    riskFlags: string[]
  }
  conversationHistory: {
    role: 'user' | 'assistant'
    content: string
    timestamp: Timestamp
  }[]
}

export interface TradeProfile {
  uid: string
  businessName: string
  trades: string[]
  location: {
    postcode: string
    serviceRadius: number // miles
    coordinates: { lat: number; lng: number }
  }
  verification: {
    identity: boolean
    insurance: boolean
    qualifications: boolean
    backgroundCheck: boolean
  }
  portfolio: {
    photos: string[]
    descriptions: string[]
  }
  availability: {
    emergency: boolean
    sameDay: boolean
    standardBookings: boolean
    workingHours: {
      start: string
      end: string
      days: string[]
    }
  }
  pricing: {
    calloutFee: number
    hourlyRate: number
    emergencyMultiplier: number
  }
  rating: {
    average: number
    count: number
  }
  createdAt: Timestamp
  updatedAt: Timestamp
}

// Firestore service class
export class FirestoreService {
  // User Profile Management
  static async createUserProfile(profile: Omit<UserProfile, 'createdAt' | 'updatedAt'>) {
    try {
      const userRef = doc(db, 'users', profile.uid)
      const userData = {
        ...profile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      }
      await setDoc(userRef, userData)
      return { success: true, error: null }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  static async getUserProfile(uid: string): Promise<{ profile: UserProfile | null; error: string | null }> {
    try {
      const userRef = doc(db, 'users', uid)
      const userSnap = await getDoc(userRef)
      
      if (userSnap.exists()) {
        return { profile: userSnap.data() as UserProfile, error: null }
      } else {
        return { profile: null, error: 'User profile not found' }
      }
    } catch (error: any) {
      return { profile: null, error: error.message }
    }
  }

  static async updateUserProfile(uid: string, updates: Partial<UserProfile>) {
    try {
      const userRef = doc(db, 'users', uid)
      await updateDoc(userRef, {
        ...updates,
        updatedAt: serverTimestamp()
      })
      return { success: true, error: null }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Job Management
  static async createJob(job: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) {
    try {
      const jobsRef = collection(db, 'jobs')
      const jobData = {
        ...job,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      }
      const docRef = await addDoc(jobsRef, jobData)
      return { jobId: docRef.id, error: null }
    } catch (error: any) {
      return { jobId: null, error: error.message }
    }
  }

  static async getJob(jobId: string): Promise<{ job: Job | null; error: string | null }> {
    try {
      const jobRef = doc(db, 'jobs', jobId)
      const jobSnap = await getDoc(jobRef)
      
      if (jobSnap.exists()) {
        return { job: { id: jobSnap.id, ...jobSnap.data() } as Job, error: null }
      } else {
        return { job: null, error: 'Job not found' }
      }
    } catch (error: any) {
      return { job: null, error: error.message }
    }
  }

  static async getUserJobs(userId: string): Promise<{ jobs: Job[]; error: string | null }> {
    try {
      const jobsRef = collection(db, 'jobs')
      const q = query(
        jobsRef,
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      )
      const snapshot = await getDocs(q)
      const jobs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Job[]
      
      return { jobs, error: null }
    } catch (error: any) {
      return { jobs: [], error: error.message }
    }
  }

  static async updateJob(jobId: string, updates: Partial<Job>) {
    try {
      const jobRef = doc(db, 'jobs', jobId)
      await updateDoc(jobRef, {
        ...updates,
        updatedAt: serverTimestamp()
      })
      return { success: true, error: null }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Trade Profile Management
  static async createTradeProfile(profile: Omit<TradeProfile, 'createdAt' | 'updatedAt'>) {
    try {
      const tradeRef = doc(db, 'trades', profile.uid)
      const tradeData = {
        ...profile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      }
      await setDoc(tradeRef, tradeData)
      return { success: true, error: null }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  static async getTradeProfile(uid: string): Promise<{ profile: TradeProfile | null; error: string | null }> {
    try {
      const tradeRef = doc(db, 'trades', uid)
      const tradeSnap = await getDoc(tradeRef)
      
      if (tradeSnap.exists()) {
        return { profile: tradeSnap.data() as TradeProfile, error: null }
      } else {
        return { profile: null, error: 'Trade profile not found' }
      }
    } catch (error: any) {
      return { profile: null, error: error.message }
    }
  }

  static async updateTradeProfile(uid: string, updates: Partial<TradeProfile>) {
    try {
      const tradeRef = doc(db, 'trades', uid)
      await updateDoc(tradeRef, {
        ...updates,
        updatedAt: serverTimestamp()
      })
      return { success: true, error: null }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Real-time listeners
  static subscribeToUserJobs(userId: string, callback: (jobs: Job[]) => void) {
    const jobsRef = collection(db, 'jobs')
    const q = query(
      jobsRef,
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc')
    )
    
    return onSnapshot(q, (snapshot) => {
      const jobs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Job[]
      callback(jobs)
    })
  }

  static subscribeToJob(jobId: string, callback: (job: Job | null) => void) {
    const jobRef = doc(db, 'jobs', jobId)
    
    return onSnapshot(jobRef, (doc) => {
      if (doc.exists()) {
        callback({ id: doc.id, ...doc.data() } as Job)
      } else {
        callback(null)
      }
    })
  }
}

export default FirestoreService