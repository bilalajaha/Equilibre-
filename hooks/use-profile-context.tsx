"use client"

import type React from "react"

import { createContext, useContext, useState, useCallback, useEffect } from "react"

export interface UserProfile {
  name: string
  email: string
  age: number
  height: number
  weight: number
  gender: string
  activityLevel: string
  healthGoal: string
  dailyCalories?: number
  dietaryPreferences?: string[]
}

export interface ProfileContextType {
  userProfile: UserProfile | null
  updateProfile: (profile: UserProfile) => void
  getProfile: () => UserProfile | null
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined)

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)

  // Load profile from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("user-profile")
    if (savedProfile) {
      try {
        setUserProfile(JSON.parse(savedProfile))
      } catch (e) {
        console.error("Failed to load user profile:", e)
      }
    }
  }, [])

  // Save profile to localStorage whenever it changes
  useEffect(() => {
    if (userProfile) {
      localStorage.setItem("user-profile", JSON.stringify(userProfile))
      window.dispatchEvent(new CustomEvent("profileUpdated", { detail: userProfile }))
    }
  }, [userProfile])

  const updateProfile = useCallback((profile: UserProfile) => {
    setUserProfile(profile)
  }, [])

  const getProfile = useCallback(() => {
    return userProfile
  }, [userProfile])

  const value: ProfileContextType = {
    userProfile,
    updateProfile,
    getProfile,
  }

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

export function useProfile() {
  const context = useContext(ProfileContext)
  if (context === undefined) {
    throw new Error("useProfile must be used within a ProfileProvider")
  }
  return context
}
