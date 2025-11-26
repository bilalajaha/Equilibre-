"use client"

import type React from "react"

import { createContext, useContext, useState, useCallback, useEffect } from "react"

export interface NutritionEntry {
  id: string
  date: string
  meal: "breakfast" | "lunch" | "dinner" | "snacks"
  name: string
  calories: number
  protein: number
  carbs?: number
  fat?: number
  fiber?: number
  sugar?: number
  quantity: string
  time: string
}

export interface ExerciseEntry {
  id: string
  date: string
  name: string
  duration: number
  category: string
  difficulty: "facile" | "moyen" | "difficile"
  targetMuscles: string[]
  completed: boolean
  caloriesBurned?: number
}

export interface DailyData {
  date: string
  nutrition: NutritionEntry[]
  exercises: ExerciseEntry[]
  notes?: string
}

export interface HealthDataContextType {
  // Nutrition
  nutritionLogs: { [date: string]: NutritionEntry[] }
  addNutritionEntry: (entry: Omit<NutritionEntry, "id">) => void
  updateNutritionEntry: (id: string, entry: NutritionEntry) => void
  deleteNutritionEntry: (id: string) => void
  getNutritionForDate: (date: string) => NutritionEntry[]

  // Exercise
  exerciseLogs: { [date: string]: ExerciseEntry[] }
  addExerciseEntry: (entry: Omit<ExerciseEntry, "id">) => void
  updateExerciseEntry: (id: string, entry: ExerciseEntry) => void
  deleteExerciseEntry: (id: string) => void
  getExerciseForDate: (date: string) => ExerciseEntry[]

  // Daily aggregates
  getDailyStats: (date: string) => {
    totalCalories: number
    totalProtein: number
    totalCarbs: number
    totalFat: number
    totalExerciseDuration: number
    totalCaloriesBurned: number
    exerciseCount: number
  }

  calculateNutritionPercentages: (
    date: string,
    targets: { calories: number; protein: number; carbs: number; fat: number },
  ) => {
    caloriePercent: number
    proteinPercent: number
    carbsPercent: number
    fatPercent: number
  }
  calculateExerciseMetrics: (date: string) => {
    totalDuration: number
    totalCaloriesBurned: number
    exerciseCount: number
    completionRate: number
  }
}

const HealthDataContext = createContext<HealthDataContextType | undefined>(undefined)

export function HealthDataProvider({ children }: { children: React.ReactNode }) {
  const [nutritionLogs, setNutritionLogs] = useState<{ [date: string]: NutritionEntry[] }>({})
  const [exerciseLogs, setExerciseLogs] = useState<{ [date: string]: ExerciseEntry[] }>({})

  // Load from localStorage on mount
  useEffect(() => {
    const savedNutrition = localStorage.getItem("nutrition-logs")
    const savedExercise = localStorage.getItem("exercise-logs")

    if (savedNutrition) {
      try {
        setNutritionLogs(JSON.parse(savedNutrition))
      } catch (e) {
        console.error("Failed to load nutrition logs:", e)
      }
    }

    if (savedExercise) {
      try {
        setExerciseLogs(JSON.parse(savedExercise))
      } catch (e) {
        console.error("Failed to load exercise logs:", e)
      }
    }
  }, [])

  // Save nutrition logs to localStorage
  useEffect(() => {
    localStorage.setItem("nutrition-logs", JSON.stringify(nutritionLogs))
  }, [nutritionLogs])

  // Save exercise logs to localStorage
  useEffect(() => {
    localStorage.setItem("exercise-logs", JSON.stringify(exerciseLogs))
  }, [exerciseLogs])

  const addNutritionEntry = useCallback((entry: Omit<NutritionEntry, "id">) => {
    const newEntry: NutritionEntry = {
      ...entry,
      id: Date.now().toString(),
    }

    setNutritionLogs((prev) => ({
      ...prev,
      [entry.date]: [...(prev[entry.date] || []), newEntry],
    }))
  }, [])

  const updateNutritionEntry = useCallback((id: string, entry: NutritionEntry) => {
    setNutritionLogs((prev) => {
      const updated = { ...prev }
      Object.keys(updated).forEach((date) => {
        updated[date] = updated[date].map((e) => (e.id === id ? entry : e))
      })
      return updated
    })
  }, [])

  const deleteNutritionEntry = useCallback((id: string) => {
    setNutritionLogs((prev) => {
      const updated = { ...prev }
      Object.keys(updated).forEach((date) => {
        updated[date] = updated[date].filter((e) => e.id !== id)
      })
      return updated
    })
  }, [])

  const getNutritionForDate = useCallback(
    (date: string) => {
      return nutritionLogs[date] || []
    },
    [nutritionLogs],
  )

  const addExerciseEntry = useCallback((entry: Omit<ExerciseEntry, "id">) => {
    const newEntry: ExerciseEntry = {
      ...entry,
      id: Date.now().toString(),
    }

    setExerciseLogs((prev) => ({
      ...prev,
      [entry.date]: [...(prev[entry.date] || []), newEntry],
    }))
  }, [])

  const updateExerciseEntry = useCallback((id: string, entry: ExerciseEntry) => {
    setExerciseLogs((prev) => {
      const updated = { ...prev }
      Object.keys(updated).forEach((date) => {
        updated[date] = updated[date].map((e) => (e.id === id ? entry : e))
      })
      return updated
    })
  }, [])

  const deleteExerciseEntry = useCallback((id: string) => {
    setExerciseLogs((prev) => {
      const updated = { ...prev }
      Object.keys(updated).forEach((date) => {
        updated[date] = updated[date].filter((e) => e.id !== id)
      })
      return updated
    })
  }, [])

  const getExerciseForDate = useCallback(
    (date: string) => {
      return exerciseLogs[date] || []
    },
    [exerciseLogs],
  )

  const getDailyStats = useCallback(
    (date: string) => {
      const nutritionEntries = nutritionLogs[date] || []
      const exerciseEntries = exerciseLogs[date] || []

      return {
        totalCalories: nutritionEntries.reduce((sum, entry) => sum + entry.calories, 0),
        totalProtein: nutritionEntries.reduce((sum, entry) => sum + entry.protein, 0),
        totalCarbs: nutritionEntries.reduce((sum, entry) => sum + (entry.carbs || 0), 0),
        totalFat: nutritionEntries.reduce((sum, entry) => sum + (entry.fat || 0), 0),
        totalExerciseDuration: exerciseEntries.reduce((sum, entry) => sum + entry.duration, 0),
        totalCaloriesBurned: exerciseEntries.reduce((sum, entry) => sum + (entry.caloriesBurned || 0), 0),
        exerciseCount: exerciseEntries.filter((e) => e.completed).length,
      }
    },
    [nutritionLogs, exerciseLogs],
  )

  const calculateNutritionPercentages = useCallback(
    (date: string, targets: { calories: number; protein: number; carbs: number; fat: number }) => {
      const nutritionEntries = nutritionLogs[date] || []

      const totalCalories = nutritionEntries.reduce((sum, entry) => sum + entry.calories, 0)
      const totalProtein = nutritionEntries.reduce((sum, entry) => sum + entry.protein, 0)
      const totalCarbs = nutritionEntries.reduce((sum, entry) => sum + (entry.carbs || 0), 0)
      const totalFat = nutritionEntries.reduce((sum, entry) => sum + (entry.fat || 0), 0)

      return {
        caloriePercent: targets.calories > 0 ? Math.round((totalCalories / targets.calories) * 100) : 0,
        proteinPercent: targets.protein > 0 ? Math.round((totalProtein / targets.protein) * 100) : 0,
        carbsPercent: targets.carbs > 0 ? Math.round((totalCarbs / targets.carbs) * 100) : 0,
        fatPercent: targets.fat > 0 ? Math.round((totalFat / targets.fat) * 100) : 0,
      }
    },
    [nutritionLogs],
  )

  const calculateExerciseMetrics = useCallback(
    (date: string) => {
      const exerciseEntries = exerciseLogs[date] || []
      const completedExercises = exerciseEntries.filter((e) => e.completed)

      return {
        totalDuration: exerciseEntries.reduce((sum, entry) => sum + entry.duration, 0),
        totalCaloriesBurned: exerciseEntries.reduce((sum, entry) => sum + (entry.caloriesBurned || 0), 0),
        exerciseCount: completedExercises.length,
        completionRate:
          exerciseEntries.length > 0 ? Math.round((completedExercises.length / exerciseEntries.length) * 100) : 0,
      }
    },
    [exerciseLogs],
  )

  const value: HealthDataContextType = {
    nutritionLogs,
    addNutritionEntry,
    updateNutritionEntry,
    deleteNutritionEntry,
    getNutritionForDate,
    exerciseLogs,
    addExerciseEntry,
    updateExerciseEntry,
    deleteExerciseEntry,
    getExerciseForDate,
    getDailyStats,
    calculateNutritionPercentages,
    calculateExerciseMetrics,
  }

  return <HealthDataContext.Provider value={value}>{children}</HealthDataContext.Provider>
}

export function useHealthData() {
  const context = useContext(HealthDataContext)
  if (context === undefined) {
    throw new Error("useHealthData must be used within a HealthDataProvider")
  }
  return context
}
