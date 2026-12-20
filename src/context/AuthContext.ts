import { createContext, useContext } from 'react'
import type { User } from '../services/authService'

export type AuthContextType = {
    currentUser: User | null
    setCurrentUser: (user: User | null) => void
}

export const AuthContext = createContext<AuthContextType | null>(null)

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth must be used inside AuthProvider')
    return context
}