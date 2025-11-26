"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  name: string
  email: string
  age: number
  weight: number
  height: number
  goal: string
  activityLevel: string
  isDemo?: boolean
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (credentials: { email: string; password: string }) => Promise<boolean>
  register: (userData: User) => Promise<boolean>
  logout: () => void
  updateProfile: (userData: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("equilibre_user")
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsAuthenticated(true)
      } catch (error) {
        console.error("Error loading user data:", error)
        localStorage.removeItem("equilibre_user")
      }
    }
  }, [])

  const login = async (credentials: { email: string; password: string }): Promise<boolean> => {
    // Demo login logic
    if (credentials.email === "demo@equilibre-plus.com" && credentials.password === "demo123") {
      const demoUser: User = {
        name: "Utilisateur Démo",
        email: "demo@equilibre-plus.com",
        age: 30,
        weight: 70,
        height: 175,
        goal: "weight_loss",
        activityLevel: "moderate",
        isDemo: true,
      }

      setUser(demoUser)
      setIsAuthenticated(true)
      localStorage.setItem("equilibre_user", JSON.stringify(demoUser))
      return true
    }

    // Check if user exists in localStorage (for registered users)
    const savedUsers = localStorage.getItem("equilibre_registered_users")
    if (savedUsers) {
      try {
        const users = JSON.parse(savedUsers)
        const foundUser = users.find(
          (u: User & { password: string }) => u.email === credentials.email && u.password === credentials.password,
        )

        if (foundUser) {
          const { password, ...userWithoutPassword } = foundUser
          setUser(userWithoutPassword)
          setIsAuthenticated(true)
          localStorage.setItem("equilibre_user", JSON.stringify(userWithoutPassword))
          return true
        }
      } catch (error) {
        console.error("Error checking registered users:", error)
      }
    }

    return false
  }

  const register = async (userData: User): Promise<boolean> => {
    try {
      // Save user to localStorage
      setUser(userData)
      setIsAuthenticated(true)
      localStorage.setItem("equilibre_user", JSON.stringify(userData))

      // Also save to registered users list for future logins
      const savedUsers = localStorage.getItem("equilibre_registered_users")
      const users = savedUsers ? JSON.parse(savedUsers) : []

      // Add password for login purposes (in real app, this would be hashed)
      const userWithPassword = { ...userData, password: "demo123" }
      users.push(userWithPassword)

      localStorage.setItem("equilibre_registered_users", JSON.stringify(users))

      return true
    } catch (error) {
      console.error("Error registering user:", error)
      return false
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem("equilibre_user")
  }

  const updateProfile = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData }
      setUser(updatedUser)
      localStorage.setItem("equilibre_user", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
