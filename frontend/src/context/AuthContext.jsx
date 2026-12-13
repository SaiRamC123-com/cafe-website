import { createContext, useContext, useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
} from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../lib/firebase.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false)
      return
    }
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })
    return () => unsub()
  }, [])

  async function login(email, password) {
    if (!auth) throw new Error('Firebase Auth is not configured.')
    return signInWithEmailAndPassword(auth, email, password)
  }

  async function resetPassword(email) {
    if (!auth) throw new Error('Firebase Auth is not configured.')
    return sendPasswordResetEmail(auth, email)
  }

  async function logout() {
    if (!auth) return
    return signOut(auth)
  }

  async function getToken() {
    if (!user) return null
    return user.getIdToken()
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, login, resetPassword, logout, getToken, isFirebaseConfigured }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
