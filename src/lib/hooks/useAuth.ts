'use client'

import React, { useState, useEffect, useContext, createContext, ReactNode } from 'react'
import { AuthService, AuthUser } from '@/lib/firebase/auth'
import { FirestoreService, UserProfile } from '@/lib/firebase/firestore'

interface AuthContextType {
  user: AuthUser | null
  profile: UserProfile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ user: AuthUser | null; error: string | null }>
  signUp: (email: string, password: string, name?: string) => Promise<{ user: AuthUser | null; error: string | null }>
  signInWithGoogle: () => Promise<{ user: AuthUser | null; error: string | null }>
  signOut: () => Promise<{ error: string | null }>
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ success: boolean; error: string | null }>
  createUserProfile: (role: 'homeowner' | 'tradesperson') => Promise<{ success: boolean; error: string | null }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = AuthService.onAuthStateChange(async (authUser) => {
      setUser(authUser)
      
      if (authUser) {
        // Load user profile from Firestore
        const { profile: userProfile } = await FirestoreService.getUserProfile(authUser.uid)
        setProfile(userProfile)
      } else {
        setProfile(null)
      }
      
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const signIn = async (email: string, password: string) => {
    setLoading(true)
    const result = await AuthService.signInWithEmail(email, password)
    setLoading(false)
    return result
  }

  const signUp = async (email: string, password: string, name?: string) => {
    setLoading(true)
    const result = await AuthService.signUpWithEmail(email, password, name)
    setLoading(false)
    return result
  }

  const signInWithGoogle = async () => {
    setLoading(true)
    const result = await AuthService.signInWithGoogle()
    setLoading(false)
    return result
  }

  const signOut = async () => {
    setLoading(true)
    const result = await AuthService.signOut()
    setUser(null)
    setProfile(null)
    setLoading(false)
    return result
  }

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return { success: false, error: 'User not authenticated' }
    
    const result = await FirestoreService.updateUserProfile(user.uid, updates)
    
    if (result.success && profile) {
      setProfile({ ...profile, ...updates })
    }
    
    return result
  }

  const createUserProfile = async (role: 'homeowner' | 'tradesperson') => {
    if (!user) return { success: false, error: 'User not authenticated' }
    
    const profileData: Omit<UserProfile, 'createdAt' | 'updatedAt'> = {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName,
      photoURL: user.photoURL,
      phoneNumber: user.phoneNumber,
      role,
      isVerified: user.emailVerified,
      preferences: {
        notifications: true,
        marketing: false,
        language: 'en'
      }
    }
    
    const result = await FirestoreService.createUserProfile(profileData)
    
    if (result.success) {
      setProfile(profileData as UserProfile)
    }
    
    return result
  }

  const contextValue: AuthContextType = {
    user,
    profile,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    updateProfile,
    createUserProfile
  }

  return React.createElement(
    AuthContext.Provider,
    { value: contextValue },
    children
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Hook for protected routes
export function useRequireAuth() {
  const { user, loading } = useAuth()
  
  useEffect(() => {
    if (!loading && !user) {
      // Redirect to login or show auth modal
      // This could be handled by your routing logic
    }
  }, [user, loading])
  
  return { user, loading }
}