'use client'

import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  User,
  updateProfile,
  PhoneAuthProvider,
  signInWithPhoneNumber,
  RecaptchaVerifier
} from 'firebase/auth'
import { auth } from './config'

// Google Auth Provider
const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({
  prompt: 'select_account'
})

// Auth types
export interface AuthUser {
  uid: string
  email: string | null
  displayName: string | null
  photoURL: string | null
  phoneNumber: string | null
  emailVerified: boolean
}

// Convert Firebase User to AuthUser
export const convertFirebaseUser = (user: User): AuthUser => ({
  uid: user.uid,
  email: user.email,
  displayName: user.displayName,
  photoURL: user.photoURL,
  phoneNumber: user.phoneNumber,
  emailVerified: user.emailVerified
})

// Auth service class
export class AuthService {
  // Email/Password Authentication
  static async signUpWithEmail(email: string, password: string, name?: string) {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password)
      
      // Update profile with name if provided
      if (name && result.user) {
        await updateProfile(result.user, {
          displayName: name
        })
      }
      
      return { user: convertFirebaseUser(result.user), error: null }
    } catch (error: any) {
      return { user: null, error: error.message }
    }
  }

  static async signInWithEmail(email: string, password: string) {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password)
      return { user: convertFirebaseUser(result.user), error: null }
    } catch (error: any) {
      return { user: null, error: error.message }
    }
  }

  // Google Authentication
  static async signInWithGoogle() {
    try {
      const result = await signInWithPopup(auth, googleProvider)
      return { user: convertFirebaseUser(result.user), error: null }
    } catch (error: any) {
      return { user: null, error: error.message }
    }
  }

  // Phone Authentication (for trade professionals)
  static async sendPhoneVerification(phoneNumber: string, recaptchaVerifier: RecaptchaVerifier) {
    try {
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier)
      return { confirmationResult, error: null }
    } catch (error: any) {
      return { confirmationResult: null, error: error.message }
    }
  }

  // Sign out
  static async signOut() {
    try {
      await signOut(auth)
      return { error: null }
    } catch (error: any) {
      return { error: error.message }
    }
  }

  // Auth state observer
  static onAuthStateChange(callback: (user: AuthUser | null) => void) {
    return onAuthStateChanged(auth, (user) => {
      callback(user ? convertFirebaseUser(user) : null)
    })
  }

  // Get current user
  static getCurrentUser(): AuthUser | null {
    const user = auth.currentUser
    return user ? convertFirebaseUser(user) : null
  }

  // Create ReCAPTCHA verifier for phone auth
  static createRecaptchaVerifier(containerId: string) {
    return new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
      callback: () => {
        // reCAPTCHA solved
      }
    })
  }
}

export default AuthService