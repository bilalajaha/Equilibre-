"use client"

import { useState } from "react"
import { useHealthData } from "@/hooks/use-health-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { Activity, Clock, Target, Play, Pause, CheckCircle, Dumbbell, Zap } from "lucide-react"
import { LogoIcon } from "@/components/logo-icon"
import { ManualExerciseEntry } from "@/components/manual-exercise-entry"

interface Exercise {
  id: string
  name: string
  category: string
  duration: number
  difficulty: "facile" | "moyen" | "difficile"
  targetMuscles: string[]
  instructions: string[]
  completed?: boolean
}

interface Workout {
  id: string
  name: string
  duration: number
  exercises: Exercise[]
  completed?: boolean
}

interface ExerciseLibraryProps {
  userProfile: any
}

const exerciseDatabase: Exercise[] = [
  {
    id: "1",
    name: "Pompes",
    category: "Force",
    duration: 60,
    difficulty: "moyen",
    targetMuscles: ["Pectoraux", "Triceps", "Épaules"],
    instructions: [
      "Position de planche, mains écartées largeur d'épaules",
      "Descendez en gardant le corps droit",
      "Remontez en poussant sur les bras",
      "Répétez 10-15 fois",
    ],
  },
  {
    id: "2",
    name: "Squats",
    category: "Force",
    duration: 45,
    difficulty: "facile",
    targetMuscles: ["Quadriceps", "Fessiers", "Mollets"],
    instructions: [
      "Pieds écartés largeur d'épaules",
      "Descendez comme pour vous asseoir",
      "Gardez le dos droit, genoux alignés",
      "Remontez en poussant sur les talons",
    ],
  },
  {
    id: "3",
    name: "Planche",
    category: "Core",
    duration: 30,
    difficulty: "moyen",
    targetMuscles: ["Abdominaux", "Core", "Épaules"],
    instructions: [
      "Position sur les avant-bras et orteils",
      "Corps aligné de la tête aux pieds",
      "Contractez les abdominaux",
      "Maintenez la position",
    ],
  },
  {
    id: "4",
    name: "Jumping Jacks",
    category: "Cardio",
    duration: 30,
    difficulty: "facile",
    targetMuscles: ["Corps entier", "Cardio"],
    instructions: [
      "Debout, pieds joints, bras le long du corps",
      "Sautez en écartant pieds et bras",
      "Revenez à la position initiale",
      "Répétez rapidement",
    ],
  },
  {
    id: "5",
    name: "Burpees",
    category: "Cardio",
    duration: 45,
    difficulty: "difficile",
    targetMuscles: ["Corps entier", "Cardio", "Force"],
    instructions: [
      "Debout, descendez en squat",
      "Placez les mains au sol, sautez en planche",
      "Faites une pompe (optionnel)",
      "Revenez en squat et sautez vers le haut",
    ],
  },
  {
    id: "6",
    name: "Fentes",
    category: "Force",
    duration: 60,
    difficulty: "moyen",
    targetMuscles: ["Quadriceps", "Fessiers", "Ischio-jambiers"],
    instructions: [
      "Debout, faites un grand pas en avant",
      "Descendez jusqu'à ce que les genoux forment 90°",
      "Remontez et changez de jambe",
      "Alternez les jambes",
    ],
  },
]

const workoutTemplates: Workout[] = [
  {
    id: "1",
    name: "Full Body Débutant",
    duration: 15,
    exercises: exerciseDatabase.slice(0, 4),
  },
  {
    id: "2",
    name: "Cardio Intense",
    duration: 20,
    exercises: [exerciseDatabase[3], exerciseDatabase[4], exerciseDatabase[1], exerciseDatabase[5]],
  },
  {
    id: "3",
    name: "Renforcement Musculaire",
    duration: 25,
    exercises: [exerciseDatabase[0], exerciseDatabase[1], exerciseDatabase[2], exerciseDatabase[5]],
  },
]

export function ExerciseLibrary({ userProfile }: ExerciseLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState("Tous")
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null)
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [isWorkoutActive, setIsWorkoutActive] = useState(false)
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set())
  const [workoutTimer, setWorkoutTimer] = useState(0)

  const { addExerciseEntry, getExerciseForDate } = useHealthData()

  const categories = ["Tous", "Force", "Cardio", "Core"]

  const filteredExercises =
    selectedCategory === "Tous" ? exerciseDatabase : exerciseDatabase.filter((ex) => ex.category === selectedCategory)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "facile":
        return "bg-green-100 text-green-800 border-green-200"
      case "moyen":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "difficile":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const startWorkout = (workout: Workout) => {
    setActiveWorkout(workout)
    setCurrentExerciseIndex(0)
    setIsWorkoutActive(true)
    setCompletedExercises(new Set())
    setWorkoutTimer(0)
  }

  const completeExercise = (exerciseId: string) => {
    const newCompleted = new Set(completedExercises)
    newCompleted.add(exerciseId)
    setCompletedExercises(newCompleted)

    if (activeWorkout && currentExerciseIndex < activeWorkout.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1)
    }
  }

  const finishWorkout = () => {
    if (activeWorkout) {
      const today = new Date().toISOString().split("T")[0]
      activeWorkout.exercises.forEach((exercise) => {
        if (completedExercises.has(exercise.id)) {
          addExerciseEntry({
            date: today,
            name: exercise.name,
            duration: exercise.duration,
            category: exercise.category,
            difficulty: exercise.difficulty,
            targetMuscles: exercise.targetMuscles,
            completed: true,
            caloriesBurned: Math.floor(exercise.duration * 5 + Math.random() * 50),
          })
        }
      })
    }

    setIsWorkoutActive(false)
    setActiveWorkout(null)
    setCurrentExerciseIndex(0)
  }

  const workoutProgress = activeWorkout ? (completedExercises.size / activeWorkout.exercises.length) * 100 : 0

  return (
    <div className="space-y-6">
      {!isWorkoutActive ? (
        <>
          <ManualExerciseEntry />

          {/* Bibliothèque d'exercices */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Dumbbell className="w-5 h-5" />
                Bibliothèque d'exercices
              </CardTitle>
              <CardDescription>
                Découvrez des exercices adaptés à votre niveau avec des instructions détaillées
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Filtres par catégorie */}
              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* Liste des exercices */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredExercises.map((exercise) => (
                  <Card key={exercise.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{exercise.name}</CardTitle>
                        <Badge className={getDifficultyColor(exercise.difficulty)}>{exercise.difficulty}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {exercise.duration}s
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="w-4 h-4" />
                          {exercise.category}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm font-medium mb-1">Muscles ciblés:</p>
                          <div className="flex flex-wrap gap-1">
                            {exercise.targetMuscles.map((muscle) => (
                              <Badge key={muscle} variant="secondary" className="text-xs">
                                {muscle}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-medium mb-2">Instructions:</p>
                          <ul className="text-xs space-y-1">
                            {exercise.instructions.slice(0, 2).map((instruction, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <span className="text-primary font-medium">{index + 1}.</span>
                                <span>{instruction}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Programmes d'entraînement */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Programmes d'entraînement
              </CardTitle>
              <CardDescription>Séances complètes adaptées à votre niveau et vos objectifs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {workoutTemplates.map((workout) => (
                  <Card key={workout.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">{workout.name}</CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {workout.duration} min
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="w-4 h-4" />
                          {workout.exercises.length} exercices
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm font-medium mb-2">Exercices inclus:</p>
                          <ul className="text-xs space-y-1">
                            {workout.exercises.slice(0, 3).map((exercise) => (
                              <li key={exercise.id} className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-primary rounded-full" />
                                {exercise.name}
                              </li>
                            ))}
                            {workout.exercises.length > 3 && (
                              <li className="text-muted-foreground">
                                +{workout.exercises.length - 3} autres exercices
                              </li>
                            )}
                          </ul>
                        </div>

                        <Button onClick={() => startWorkout(workout)} className="w-full">
                          <Play className="w-4 h-4 mr-2" />
                          Commencer l'entraînement
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        /* Interface d'entraînement active */
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <LogoIcon className="w-5 h-5" />
                  {activeWorkout?.name}
                </CardTitle>
                <CardDescription>
                  Exercice {currentExerciseIndex + 1} sur {activeWorkout?.exercises.length}
                </CardDescription>
              </div>
              <Button variant="outline" onClick={finishWorkout}>
                <Pause className="w-4 h-4 mr-2" />
                Terminer
              </Button>
            </div>
            <Progress value={workoutProgress} className="mt-4" />
          </CardHeader>
          <CardContent>
            {activeWorkout && (
              <div className="space-y-6">
                {/* Exercice actuel */}
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <Zap className="w-16 h-16 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{activeWorkout.exercises[currentExerciseIndex]?.name}</h3>
                  <div className="flex justify-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {activeWorkout.exercises[currentExerciseIndex]?.duration}s
                    </div>
                    <Badge className={getDifficultyColor(activeWorkout.exercises[currentExerciseIndex]?.difficulty)}>
                      {activeWorkout.exercises[currentExerciseIndex]?.difficulty}
                    </Badge>
                  </div>
                </div>

                {/* Instructions */}
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">Instructions:</h4>
                  <ul className="space-y-2">
                    {activeWorkout.exercises[currentExerciseIndex]?.instructions.map((instruction, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </span>
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bouton de validation */}
                <div className="text-center">
                  <Button
                    size="lg"
                    onClick={() => completeExercise(activeWorkout.exercises[currentExerciseIndex].id)}
                    disabled={completedExercises.has(activeWorkout.exercises[currentExerciseIndex].id)}
                    className="px-8"
                  >
                    {completedExercises.has(activeWorkout.exercises[currentExerciseIndex].id) ? (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Exercice terminé
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Marquer comme terminé
                      </>
                    )}
                  </Button>
                </div>

                {/* Liste des exercices avec statut */}
                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-3">Progression de la séance:</h4>
                  <div className="space-y-2">
                    {activeWorkout.exercises.map((exercise, index) => (
                      <div
                        key={exercise.id}
                        className={`flex items-center gap-3 p-2 rounded ${
                          index === currentExerciseIndex ? "bg-primary/10 border border-primary/20" : ""
                        }`}
                      >
                        <Checkbox
                          checked={completedExercises.has(exercise.id)}
                          disabled
                          className="data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                        />
                        <span
                          className={`flex-1 ${completedExercises.has(exercise.id) ? "line-through text-muted-foreground" : ""}`}
                        >
                          {exercise.name}
                        </span>
                        <span className="text-sm text-muted-foreground">{exercise.duration}s</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message de fin */}
                {workoutProgress === 100 && (
                  <div className="text-center p-6 bg-green-50 border border-green-200 rounded-lg">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                    <h3 className="text-xl font-bold text-green-800 mb-2">Félicitations !</h3>
                    <p className="text-green-700 mb-4">Vous avez terminé votre séance d'entraînement !</p>
                    <Button onClick={finishWorkout} className="bg-green-600 hover:bg-green-700">
                      Terminer la séance
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
