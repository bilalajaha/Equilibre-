"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Search, Flame, Beef, Wheat, Droplet, X, ChevronDown, ChevronUp } from "lucide-react"

interface Recipe {
  id: string
  name: string
  description: string
  image: string
  calories: number
  protein: number
  carbs: number
  fat: number
  category: "breakfast" | "lunch" | "dinner" | "snacks"
  prepTime: string
  ingredients: string[]
  preparation: string
  detailedDescription: string
  preparationSteps: string[]
}

const RECIPES: Recipe[] = [
  // Breakfast Recipes
  {
    id: "1",
    name: "Flocons d'avoine avec fruits",
    description:
      "Cuire les flocons d'avoine dans le lait jusqu'à ce qu'ils soient tendres. Garnir avec des tranches de banane et des baies.",
    image: "/oatmeal-with-fruits-and-berries.jpg",
    calories: 280,
    protein: 8,
    carbs: 48,
    fat: 4,
    category: "breakfast",
    prepTime: "10 min",
    ingredients: ["50g flocons d'avoine", "200ml lait à faible teneur en graisses", "1 banane", "poignée de baies"],
    preparation:
      "Cuire les flocons d'avoine dans le lait jusqu'à ce qu'ils soient tendres. Ajouter des tranches de banane et des baies au-dessus. Servir chaud.",
    detailedDescription:
      "Ingrédients: 50g flocons d'avoine, 200ml lait à faible teneur en graisses, 1 banane, baies.\nPréparation: Cuire les flocons d'avoine dans le lait jusqu'à ce qu'ils soient tendres. Ajouter des tranches de banane et des baies au-dessus. Servir chaud.",
    preparationSteps: [
      "Placer les flocons d'avoine dans une casserole et ajouter le lait.",
      "Cuire à feu moyen, en remuant occasionnellement, jusqu'à ce que les flocons soient tendres (~5 minutes).",
      "Couper la banane et la placer au-dessus.",
      "Ajouter les baies.",
      "Servir chaud.",
    ],
  },
  {
    id: "2",
    name: "Toast d'avocat avec œuf bouilli",
    description: "Étaler de la purée d'avocat sur le toast. Ajouter des tranches d'œuf bouilli.",
    image: "/avocado-toast-with-boiled-egg.jpg",
    calories: 320,
    protein: 14,
    carbs: 28,
    fat: 14,
    category: "breakfast",
    prepTime: "10 min",
    ingredients: ["2 tranches de pain complet", "½ avocat", "1 œuf bouilli"],
    preparation: "Étaler de la purée d'avocat sur le toast. Ajouter des tranches d'œuf bouilli. Prêt à manger.",
    detailedDescription:
      "Ingrédients: 2 tranches de pain complet, ½ avocat, 1 œuf bouilli.\nPréparation: Étaler de la purée d'avocat sur le toast. Ajouter des tranches d'œuf bouilli. Prêt à manger.",
    preparationSteps: [
      "Bouillir l'œuf pendant 8 minutes.",
      "Étaler la moitié de l'avocat dans un bol.",
      "Ajouter les flocons d'avoine et l'œuf, mélanger pour former une pâte.",
      "Faire chauffer une poêle sans teflon à feu moyen.",
      "Verser une cuillère de pâte dans la poêle et cuire chaque côté jusqu'à ce qu'il soit doré (~2-3 minutes par côté).",
      "Servir chaud avec du miel ou des fruits si désiré.",
    ],
  },
  {
    id: "3",
    name: "Smoothie de spinach et de banane",
    description:
      "Mélanger du spinach, de la banane et du lait d'amande jusqu'à obtenir une consistance lisse. Servir frais.",
    image: "/spinach-banana-smoothie.jpg",
    calories: 180,
    protein: 6,
    carbs: 32,
    fat: 3,
    category: "breakfast",
    prepTime: "5 min",
    ingredients: ["1 tasse de spinach", "1 banane", "150ml de lait d'amande"],
    preparation:
      "Mélanger du spinach, de la banane et du lait d'amande jusqu'à obtenir une consistance lisse. Servir frais.",
    detailedDescription:
      "Ingrédients: 1 tasse de spinach, 1 banane, 150ml de lait d'amande.\nPréparation: Mélanger du spinach, de la banane et du lait d'amande jusqu'à obtenir une consistance lisse. Servir frais.",
    preparationSteps: [
      "Placer le spinach, la banane et le lait d'amande dans un mixeur.",
      "Mélanger jusqu'à obtenir une consistance lisse.",
      "Verser dans un verre et servir immédiatement.",
    ],
  },
  {
    id: "4",
    name: "Pancakes aux flocons d'avoine et à la banane",
    description:
      "Mélanger les ingrédients, cuire les pancakes sur une poêle sans teflon jusqu'à ce qu'ils soient dorés. Servir chaud.",
    image: "/banana-oat-pancakes.jpg",
    calories: 320,
    protein: 12,
    carbs: 42,
    fat: 8,
    category: "breakfast",
    prepTime: "15 min",
    ingredients: ["1 banane écrabouillée", "50g de flocons d'avoine", "1 œuf"],
    preparation:
      "Mélanger les ingrédients, cuire les pancakes sur une poêle sans teflon jusqu'à ce qu'ils soient dorés. Servir chaud.",
    detailedDescription:
      "Ingrédients: 1 banane écrabouillée, 50g de flocons d'avoine, 1 œuf.\nPréparation: Mélanger les ingrédients, cuire les pancakes sur une poêle sans teflon jusqu'à ce qu'ils soient dorés. Servir chaud.",
    preparationSteps: [
      "Écrabouiller la banane dans un bol.",
      "Ajouter les flocons d'avoine et l'œuf, mélanger pour former une pâte.",
      "Faire chauffer une poêle sans teflon à feu moyen.",
      "Verser une cuillère de pâte dans la poêle et cuire chaque côté jusqu'à ce qu'il soit doré (~2-3 minutes par côté).",
      "Servir chaud avec du miel ou des fruits si désiré.",
    ],
  },
  {
    id: "5",
    name: "Yaourt grec avec du miel et des noix",
    description: "Mélanger du miel au yaourt et ajouter des noix au-dessus. Prêt à servir.",
    image: "/greek-yogurt-with-honey-and-nuts.jpg",
    calories: 240,
    protein: 18,
    carbs: 20,
    fat: 8,
    category: "breakfast",
    prepTime: "5 min",
    ingredients: ["150g de yaourt grec", "1 cuillère à soupe de miel", "15g de noix mixtes"],
    preparation: "Mélanger du miel au yaourt et ajouter des noix au-dessus. Prêt à servir.",
    detailedDescription:
      "Ingrédients: 150g de yaourt grec, 1 cuillère à soupe de miel, 15g de noix mixtes.\nPréparation: Mélanger du miel au yaourt et ajouter des noix au-dessus. Prêt à servir.",
    preparationSteps: [
      "Placer le yaourt dans un bol.",
      "Mélanger le miel.",
      "Éparpiller les noix au-dessus.",
      "Servir immédiatement.",
    ],
  },
  {
    id: "6",
    name: "Pouding de chia avec des baies",
    description:
      "Faire reposer les graines de chia dans le lait pendant la nuit. Ajouter des baies au-dessus. Servir frais.",
    image: "/chia-pudding-with-berries.jpg",
    calories: 220,
    protein: 8,
    carbs: 24,
    fat: 10,
    category: "breakfast",
    prepTime: "480 min",
    ingredients: ["3 cuillères à soupe de graines de chia", "150ml de lait", "poignée de baies"],
    preparation:
      "Faire reposer les graines de chia dans le lait pendant la nuit. Ajouter des baies au-dessus. Servir frais.",
    detailedDescription:
      "Ingrédients: 3 cuillères à soupe de graines de chia, 150ml de lait, baies.\nPréparation: Faire reposer les graines de chia dans le lait pendant la nuit. Ajouter des baies au-dessus. Servir frais.",
    preparationSteps: [
      "Placer les graines de chia dans un bol et ajouter le lait.",
      "Bien mélanger et réfrigérer pendant 6-8 heures ou la nuit.",
      "Ajouter des baies au-dessus avant de servir.",
      "Servir frais.",
    ],
  },
  {
    id: "7",
    name: "Omelette aux légumes",
    description:
      "Battre les œufs, ajouter les légumes, cuire dans une poêle jusqu'à ce qu'ils soient cuits. Servir chaud.",
    image: "/vegetable-omelette.jpg",
    calories: 240,
    protein: 16,
    carbs: 8,
    fat: 14,
    category: "breakfast",
    prepTime: "15 min",
    ingredients: ["2 œufs", "½ tasse de légumes hachés (tomate, spinach, poivron rouge)"],
    preparation:
      "Battre les œufs, ajouter les légumes, cuire dans une poêle jusqu'à ce qu'ils soient cuits. Servir chaud.",
    detailedDescription:
      "Ingrédients: 2 œufs, légumes hachés.\nPréparation: Battre les œufs, ajouter les légumes, cuire dans une poêle jusqu'à ce qu'ils soient cuits. Servir chaud.",
    preparationSteps: [
      "Battre les œufs dans un bol avec un peu de sel et de poivre.",
      "Faire chauffer une poêle et ajouter les légumes hachés.",
      "Verser les œufs sur les légumes et cuire à feu moyen jusqu'à ce qu'ils soient cuits.",
      "Fouetter l'omelette et servir chaud.",
    ],
  },
  {
    id: "8",
    name: "Toast au fromage à faible teneur en graisses avec des concombres",
    description: "Placer le fromage et les concombres sur le toast. Prêt à manger.",
    image: "/cheese-toast-with-cucumber.jpg",
    calories: 200,
    protein: 10,
    carbs: 24,
    fat: 6,
    category: "breakfast",
    prepTime: "5 min",
    ingredients: ["2 tranches de pain complet", "30g de fromage à faible teneur en graisses", "tranches de concombre"],
    preparation: "Placer le fromage et les concombres sur le toast. Prêt à manger.",
    detailedDescription:
      "Ingrédients: 2 tranches de pain, 30g de fromage à faible teneur en graisses, concombre.\nPréparation: Placer le fromage et les concombres sur le toast. Prêt à manger.",
    preparationSteps: [
      "Placer les tranches de fromage sur le toast.",
      "Ajouter les tranches de concombre au-dessus.",
      "Servir immédiatement.",
    ],
  },
  {
    id: "9",
    name: "Cornflakes avec du lait à faible teneur en graisses",
    description: "Verser du lait sur les cornflakes et savourer immédiatement.",
    image: "/cornflakes-with-milk.jpg",
    calories: 180,
    protein: 6,
    carbs: 36,
    fat: 2,
    category: "breakfast",
    prepTime: "5 min",
    ingredients: ["40g de cornflakes", "150ml de lait à faible teneur en graisses"],
    preparation: "Verser du lait sur les cornflakes et savourer immédiatement.",
    detailedDescription:
      "Ingrédients: 40g de cornflakes, 150ml de lait à faible teneur en graisses.\nPréparation: Verser du lait sur les cornflakes et savourer immédiatement.",
    preparationSteps: ["Placer les cornflakes dans un bol.", "Verser le lait sur eux.", "Servir immédiatement."],
  },
  {
    id: "10",
    name: "Petit gâteau aux pommes",
    description:
      "Disposer les tranches de pomme, ajouter des flocons et de la cannelle. Cuire à 180°C pendant 15 minutes. Servir chaud.",
    image: "/mini-apple-pie.jpg",
    calories: 160,
    protein: 3,
    carbs: 32,
    fat: 2,
    category: "breakfast",
    prepTime: "20 min",
    ingredients: ["1 pomme en tranches", "1 cuillère à soupe de flocons", "pincée de cannelle"],
    preparation:
      "Disposer les tranches de pomme, ajouter des flocons et de la cannelle. Cuire à 180°C pendant 15 minutes. Servir chaud.",
    detailedDescription:
      "Ingrédients: 1 pomme, 1 cuillère à soupe de flocons, cannelle.\nPréparation: Disposer les tranches de pomme, ajouter des flocons et de la cannelle. Cuire à 180°C pendant 15 minutes. Servir chaud.",
    preparationSteps: [
      "Couper la pomme en tranches et la placer dans un petit plat de cuisson.",
      "Éparpiller les flocons et la cannelle au-dessus.",
      "Cuire au four préchauffé à 180°C (356°F) pendant 15 minutes.",
      "Servir chaud.",
    ],
  },

  // Lunch Recipes
  {
    id: "11",
    name: "Poulet grillé avec légumes sautés",
    description: "Griller le poulet et sauter les légumes. Servir chaud.",
    image: "/grilled-chicken-with-vegetables.jpg",
    calories: 380,
    protein: 45,
    carbs: 18,
    fat: 12,
    category: "lunch",
    prepTime: "30 min",
    ingredients: [
      "150g de filet de poulet",
      "légumes variés (carotte, zucchini, brocoli)",
      "1 cuillère à café d'huile d'olive",
    ],
    preparation: "Griller le poulet et sauter les légumes. Servir chaud.",
    detailedDescription:
      "Ingrédients: 150g de poulet, légumes variés, 1 cuillère à café d'huile d'olive.\nPréparation: Griller le poulet et sauter les légumes. Servir chaud.",
    preparationSteps: [
      "Étaler le poulet avec du sel, du poivre et des épices optionnelles.",
      "Griller le poulet pendant 6-8 minutes de chaque côté jusqu'à ce qu'il soit bien cuit.",
      "Chauffer l'huile d'olive dans une poêle, sauter les légumes pendant 5 minutes.",
      "Servir le poulet avec les légumes.",
    ],
  },
  {
    id: "12",
    name: "Salade de thon avec légumes",
    description: "Mélanger les ingrédients et arroser d'huile d'olive. Servir frais.",
    image: "/tuna-salad-with-vegetables.jpg",
    calories: 280,
    protein: 32,
    carbs: 12,
    fat: 10,
    category: "lunch",
    prepTime: "10 min",
    ingredients: ["1 can de thon en eau", "laitue", "tomate", "concombre", "1 cuillère à café d'huile d'olive"],
    preparation: "Mélanger les ingrédients et arroser d'huile d'olive. Servir frais.",
    detailedDescription:
      "Ingrédients: Thon, laitue, tomate, concombre, huile d'olive.\nPréparation: Mélanger les ingrédients et arroser d'huile d'olive. Servir frais.",
    preparationSteps: [
      "Égoutter le thon et le placer dans un bol.",
      "Ajouter des légumes hachés : laitue, tomate et concombre.",
      "Arroser avec de l'huile d'olive et mélanger.",
      "Servir frais.",
    ],
  },
  {
    id: "13",
    name: "Saumon grillé avec du riz brun",
    description: "Griller le saumon, cuire le riz, égoutter le brocoli. Servir sur un plat.",
    image: "/grilled-salmon-with-brown-rice.jpg",
    calories: 420,
    protein: 38,
    carbs: 42,
    fat: 10,
    category: "lunch",
    prepTime: "35 min",
    ingredients: ["120g de saumon", "50g de riz brun", "brocoli égoutté"],
    preparation: "Griller le saumon, cuire le riz, égoutter le brocoli. Servir sur un plat.",
    detailedDescription:
      "Ingrédients: Saumon, riz brun, brocoli.\nPréparation: Griller le saumon, cuire le riz, égoutter le brocoli. Servir sur un plat.",
    preparationSteps: [
      "Étaler le saumon avec du sel et du poivre.",
      "Griller pendant 4-5 minutes de chaque côté.",
      "Cuire le riz brun selon les instructions du paquet.",
      "Égoutter le brocoli et servir ensemble.",
    ],
  },
  {
    id: "14",
    name: "Soupe de lentilles avec légumes",
    description:
      "Simmer les lentilles avec les légumes et les épices jusqu'à ce qu'elles soient tendres. Servir chaud.",
    image: "/lentil-stew-with-vegetables.jpg",
    calories: 320,
    protein: 18,
    carbs: 48,
    fat: 4,
    category: "lunch",
    prepTime: "40 min",
    ingredients: ["100g de lentilles", "carottes", "céleri", "tomate", "épices"],
    preparation:
      "Simmer les lentilles avec les légumes et les épices jusqu'à ce qu'elles soient tendres. Servir chaud.",
    detailedDescription:
      "Ingrédients: Lentilles, carottes, céleri, tomate, épices.\nPréparation: Simmer les lentilles avec les légumes et les épices jusqu'à ce qu'elles soient tendres. Servir chaud.",
    preparationSteps: [
      "Rincer les lentilles et les placer dans une casserole avec de l'eau.",
      "Ajouter des carottes, du céleri, une tomate et des épices.",
      "Simmer pendant 25-30 minutes jusqu'à ce que les lentilles et les légumes soient tendres.",
      "Servir chaud.",
    ],
  },
  {
    id: "15",
    name: "Kofta de poulet grillé avec salade",
    description: "Griller les kofta de poulet et servir avec une salade fraîche.",
    image: "/baked-chicken-kofta-with-salad.jpg",
    calories: 360,
    protein: 42,
    carbs: 16,
    fat: 12,
    category: "lunch",
    prepTime: "30 min",
    ingredients: ["150g de viande hachée de poulet", "persil", "épices", "salade fraîche"],
    preparation: "Griller les kofta de poulet et servir avec une salade fraîche.",
    detailedDescription:
      "Ingrédients: Viande hachée de poulet, persil, épices, salade.\nPréparation: Griller les kofta de poulet et servir avec une salade fraîche.",
    preparationSteps: [
      "Mélanger la viande hachée de poulet avec du persil et des épices.",
      "Former des petits boules ou des doigts.",
      "Griller au four préchauffé à 180°C (356°F) pendant 20 minutes.",
      "Servir avec une salade fraîche.",
    ],
  },
  {
    id: "16",
    name: "Salade de quinoa avec légumes",
    description: "Cuire la quinoa, la mélanger avec les légumes et l'huile d'olive. Servir frais.",
    image: "/quinoa-salad-with-vegetables.jpg",
    calories: 340,
    protein: 12,
    carbs: 42,
    fat: 12,
    category: "lunch",
    prepTime: "25 min",
    ingredients: ["50g de quinoa", "concombre", "tomate", "poivron rouge", "1 cuillère à café d'huile d'olive"],
    preparation: "Cuire la quinoa, la mélanger avec les légumes et l'huile d'olive. Servir frais.",
    detailedDescription:
      "Ingrédients: Quinoa, concombre, tomate, poivron rouge, huile d'olive.\nPréparation: Cuire la quinoa, la mélanger avec les légumes et l'huile d'olive. Servir frais.",
    preparationSteps: [
      "Cuire la quinoa selon les instructions du paquet et laisser refroidir légèrement.",
      "Ajouter des légumes hachés : concombre, tomate et poivron rouge.",
      "Arroser avec de l'huile d'olive et mélanger.",
      "Servir frais.",
    ],
  },
  {
    id: "17",
    name: "Soupe de légumes avec poulet",
    description: "Faire bouillir le poulet et les légumes dans de l'eau jusqu'à ce qu'ils soient cuits. Servir chaud.",
    image: "/vegetable-soup-with-chicken.jpg",
    calories: 280,
    protein: 28,
    carbs: 24,
    fat: 6,
    category: "lunch",
    prepTime: "35 min",
    ingredients: ["100g de filet de poulet", "légumes variés (carotte, céleri, spinach)"],
    preparation: "Faire bouillir le poulet et les légumes dans de l'eau jusqu'à ce qu'ils soient cuits. Servir chaud.",
    detailedDescription:
      "Ingrédients: Poulet, légumes variés.\nPréparation: Faire bouillir le poulet et les légumes dans de l'eau jusqu'à ce qu'ils soient cuits. Servir chaud.",
    preparationSteps: [
      "Couper le poulet en petits cubes.",
      "Placer le poulet et les légumes dans une casserole avec de l'eau et des épices.",
      "Porter à ébullition, puis mijoter pendant 20 minutes.",
      "Servir chaud.",
    ],
  },
  {
    id: "18",
    name: "Pâtes entières avec sauce tomate et légumes",
    description: "Cuire les pâtes, les mélanger avec la sauce et les légumes. Servir chaud.",
    image: "/whole-wheat-pasta-with-tomato-sauce.jpg",
    calories: 380,
    protein: 14,
    carbs: 58,
    fat: 8,
    category: "lunch",
    prepTime: "25 min",
    ingredients: ["60g de pâtes entières", "sauce tomate", "spinach", "poivron rouge"],
    preparation: "Cuire les pâtes, les mélanger avec la sauce et les légumes. Servir chaud.",
    detailedDescription:
      "Ingrédients: Pâtes, sauce tomate, spinach, poivron rouge.\nPréparation: Cuire les pâtes, les mélanger avec la sauce et les légumes. Servir chaud.",
    preparationSteps: [
      "Cuire les pâtes selon les instructions du paquet.",
      "Chauffer la sauce tomate et ajouter des légumes hachés.",
      "Mélanger les pâtes cuites avec la sauce et les légumes.",
      "Servir chaud.",
    ],
  },
  {
    id: "19",
    name: "Burger de poulet sain (sans pain)",
    description: "Griller les pattes et servir avec des légumes. Prêt à manger.",
    image: "/healthy-chicken-burger-no-bun.jpg",
    calories: 320,
    protein: 42,
    carbs: 12,
    fat: 10,
    category: "lunch",
    prepTime: "20 min",
    ingredients: ["150g de viande hachée de poulet", "laitue", "tomate", "concombre"],
    preparation: "Griller les pattes et servir avec des légumes. Prêt à manger.",
    detailedDescription:
      "Ingrédients: Viande hachée de poulet, laitue, tomate, concombre.\nPréparation: Griller les pattes et servir avec des légumes. Prêt à manger.",
    preparationSteps: [
      "Former la viande hachée de poulet en pattes.",
      "Griller pendant 5-6 minutes de chaque côté.",
      "Servir avec de la laitue, de la tomate et du concombre.",
    ],
  },
  {
    id: "20",
    name: "Salade d'œufs bouillis avec de l'avocat",
    description: "Couper et mélanger les ingrédients. Servir frais.",
    image: "/boiled-egg-salad-with-avocado.jpg",
    calories: 300,
    protein: 16,
    carbs: 14,
    fat: 18,
    category: "lunch",
    prepTime: "10 min",
    ingredients: ["2 œufs bouillis", "½ avocat", "laitue", "tomate"],
    preparation: "Couper et mélanger les ingrédients. Servir frais.",
    detailedDescription:
      "Ingrédients: Œufs bouillis, avocat, laitue, tomate.\nPréparation: Couper et mélanger les ingrédients. Servir frais.",
    preparationSteps: [
      "Bouillir les œufs pendant 8 minutes.",
      "Découper les œufs et l'avocat en dés.",
      "Mélanger avec de la laitue et de la tomate.",
      "Servir frais.",
    ],
  },

  // Dinner Recipes
  {
    id: "21",
    name: "Saumon fumé avec salade verte",
    description: "Placer le saumon sur les feuilles de salade. Servir immédiatement.",
    image: "/smoked-salmon-with-green-salad.jpg",
    calories: 320,
    protein: 36,
    carbs: 12,
    fat: 14,
    category: "dinner",
    prepTime: "10 min",
    ingredients: ["120g de saumon fumé", "laitue", "concombre", "tomate"],
    preparation: "Placer le saumon sur les feuilles de salade. Servir immédiatement.",
    detailedDescription:
      "Ingrédients: Saumon fumé, laitue, concombre, tomate.\nPréparation: Placer le saumon sur les feuilles de salade. Servir immédiatement.",
    preparationSteps: [
      "Arranger les feuilles de laitue, le concombre et la tomate sur un plat.",
      "Placer le saumon fumé au-dessus.",
      "Servir frais.",
    ],
  },
  {
    id: "22",
    name: "Œufs bouillis avec légumes rôtis",
    description: "Rôtir les légumes, servir avec les œufs. Servir chaud.",
    image: "/boiled-eggs-with-roasted-vegetables.jpg",
    calories: 280,
    protein: 18,
    carbs: 24,
    fat: 12,
    category: "dinner",
    prepTime: "30 min",
    ingredients: ["2 œufs bouillis", "légumes variés rôtis (zucchini, carottes, poivrons)"],
    preparation: "Rôtir les légumes, servir avec les œufs. Servir chaud.",
    detailedDescription:
      "Ingrédients: Œufs bouillis, légumes rôtis.\nPréparation: Rôtir les légumes, servir avec les œufs. Servir chaud.",
    preparationSteps: [
      "Bouillir les œufs pendant 8 minutes.",
      "Rôtir le zucchini, les carottes et les poivrons au four à 180°C (356°F) pendant 15 minutes.",
      "Servir les œufs avec les légumes rôtis.",
    ],
  },
  {
    id: "23",
    name: "Soupe de lentilles rouges",
    description: "Cuire les lentilles avec les légumes. Émietter si nécessaire. Servir chaud.",
    image: "/red-lentil-soup.jpg",
    calories: 240,
    protein: 14,
    carbs: 36,
    fat: 3,
    category: "dinner",
    prepTime: "35 min",
    ingredients: ["100g de lentilles rouges", "oignon", "carotte", "épices"],
    preparation: "Cuire les lentilles avec les légumes. Émietter si nécessaire. Servir chaud.",
    detailedDescription:
      "Ingrédients: Lentilles rouges, oignon, carotte, épices.\nPréparation: Cuire les lentilles avec les légumes. Émietter si nécessaire. Servir chaud.",
    preparationSteps: [
      "Rincer les lentilles rouges.",
      "Placer les lentilles rouges, l'oignon haché, la carotte et les épices dans une casserole avec de l'eau.",
      "Simmer pendant 20-25 minutes.",
      "Émietter si désiré et servir chaud.",
    ],
  },
  {
    id: "24",
    name: "Zucchinis farcis avec des légumes et de la quinoa",
    description: "Farcer les zucchinis et cuire jusqu'à ce qu'ils soient tendres. Servir chaud.",
    image: "/zucchini-stuffed-with-vegetables-and-quinoa.jpg",
    calories: 280,
    protein: 12,
    carbs: 38,
    fat: 8,
    category: "dinner",
    prepTime: "35 min",
    ingredients: ["2 zucchinis", "50g de quinoa", "légumes hachés", "épices"],
    preparation: "Farcer les zucchinis et cuire jusqu'à ce qu'ils soient tendres. Servir chaud.",
    detailedDescription:
      "Ingrédients: Zucchinis, quinoa, légumes, épices.\nPréparation: Farcer les zucchinis et cuire jusqu'à ce qu'ils soient tendres. Servir chaud.",
    preparationSteps: [
      "Vider les zucchinis.",
      "Mélanger la quinoa cuite avec les légumes hachés et les épices.",
      "Farcer les zucchinis et cuire au four à 180°C (356°F) pendant 15-20 minutes.",
      "Servir chaud.",
    ],
  },
  {
    id: "25",
    name: "Salade de thon et d'avocat",
    description: "Mélanger les ingrédients et servir immédiatement.",
    image: "/tuna-and-avocado-salad.jpg",
    calories: 320,
    protein: 32,
    carbs: 14,
    fat: 14,
    category: "dinner",
    prepTime: "10 min",
    ingredients: ["1 can de thon", "½ avocat", "laitue", "tomate"],
    preparation: "Mélanger les ingrédients et servir immédiatement.",
    detailedDescription:
      "Ingrédients: Thon, avocat, laitue, tomate.\nPréparation: Mélanger les ingrédients et servir immédiatement.",
    preparationSteps: [
      "Égoutter le thon et le placer dans un bol.",
      "Découper l'avocat et l'ajouter au thon.",
      "Mélanger avec de la laitue et de la tomate.",
      "Servir immédiatement.",
    ],
  },
  {
    id: "26",
    name: "Poulet grillé avec des asperges",
    description: "Cuire au four à 180°C jusqu'à ce qu'il soit cuit. Servir chaud.",
    image: "/oven-baked-chicken-with-asparagus.jpg",
    calories: 340,
    protein: 42,
    carbs: 12,
    fat: 12,
    category: "dinner",
    prepTime: "30 min",
    ingredients: ["150g de filet de poulet", "100g d'asperges", "épices"],
    preparation: "Cuire au four à 180°C jusqu'à ce qu'il soit cuit. Servir chaud.",
    detailedDescription:
      "Ingrédients: Filet de poulet, asperges, épices.\nPréparation: Cuire au four à 180°C jusqu'à ce qu'il soit cuit. Servir chaud.",
    preparationSteps: [
      "Étaler le poulet et les asperges avec des épices.",
      "Cuire au four préchauffé à 180°C (356°F) pendant 20 minutes.",
      "Servir chaud.",
    ],
  },
  {
    id: "27",
    name: "Omelette aux champignons et aux feuilles de spinach",
    description: "Cuire les œufs avec les légumes jusqu'à ce qu'ils soient cuits. Servir chaud.",
    image: "/mushroom-and-spinach-omelette.jpg",
    calories: 260,
    protein: 18,
    carbs: 8,
    fat: 16,
    category: "dinner",
    prepTime: "15 min",
    ingredients: ["2 œufs", "½ tasse de champignons", "½ tasse de feuilles de spinach"],
    preparation: "Cuire les œufs avec les légumes jusqu'à ce qu'ils soient cuits. Servir chaud.",
    detailedDescription:
      "Ingrédients: Œufs, champignons, feuilles de spinach.\nPréparation: Cuire les œufs avec les légumes jusqu'à ce qu'ils soient cuits. Servir chaud.",
    preparationSteps: [
      "Battre les œufs dans un bol.",
      "Sauter les champignons et les feuilles de spinach légèrement.",
      "Verser les œufs sur les légumes et cuire jusqu'à ce qu'ils soient cuits.",
      "Servir chaud.",
    ],
  },
  {
    id: "28",
    name: "Poisson grillé avec salade de tomate et de concombre",
    description: "Griller le poisson et servir avec une salade fraîche.",
    image: "/grilled-fish-with-tomato-cucumber-salad.jpg",
    calories: 300,
    protein: 38,
    carbs: 14,
    fat: 10,
    category: "dinner",
    prepTime: "25 min",
    ingredients: ["120g de filet de poisson", "laitue", "tomate", "concombre"],
    preparation: "Griller le poisson et servir avec une salade fraîche.",
    detailedDescription:
      "Ingrédients: Filet de poisson, laitue, tomate, concombre.\nPréparation: Griller le poisson et servir avec une salade fraîche.",
    preparationSteps: [
      "Étaler le filet de poisson et le griller pendant 4-5 minutes de chaque côté.",
      "Mélanger les tomates et les concombres pour la salade.",
      "Servir le poisson avec la salade.",
    ],
  },
  {
    id: "29",
    name: "Soupe de légumes avec des pois blancs",
    description: "Faire bouillir les pois blancs avec les légumes. Émietter si désiré. Servir chaud.",
    image: "/vegetable-soup-with-white-beans.jpg",
    calories: 260,
    protein: 12,
    carbs: 42,
    fat: 3,
    category: "dinner",
    prepTime: "40 min",
    ingredients: ["100g de pois blancs", "légumes variés", "épices"],
    preparation: "Faire bouillir les pois blancs avec les légumes. Émietter si désiré. Servir chaud.",
    detailedDescription:
      "Ingrédients: Pois blancs, légumes, épices.\nPréparation: Faire bouillir les pois blancs avec les légumes. Émietter si désiré. Servir chaud.",
    preparationSteps: [
      "Rincer les pois blancs et les faire reposer si nécessaire.",
      "Placer les pois blancs et les légumes dans une casserole avec de l'eau et des épices.",
      "Simmer jusqu'à ce que les pois blancs et les légumes soient tendres (~30-35 minutes).",
      "Émietter si désiré et servir chaud.",
    ],
  },
  {
    id: "30",
    name: "Wraps de laitue avec du poulet grillé",
    description: "Enrouler les ingrédients dans des feuilles de laitue. Servir immédiatement.",
    image: "/lettuce-wraps-with-grilled-chicken.jpg",
    calories: 280,
    protein: 38,
    carbs: 12,
    fat: 8,
    category: "dinner",
    prepTime: "20 min",
    ingredients: ["150g de poulet grillé", "feuilles de laitue", "tomate", "concombre"],
    preparation: "Enrouler les ingrédients dans des feuilles de laitue. Servir immédiatement.",
    detailedDescription:
      "Ingrédients: Poulet grillé, laitue, tomate, concombre.\nPréparation: Enrouler les ingrédients dans des feuilles de laitue. Servir immédiatement.",
    preparationSteps: [
      "Griller les bandes de poulet jusqu'à ce qu'ils soient bien cuits.",
      "Laver et essorer les feuilles de laitue.",
      "Placer le poulet, la tomate et le concombre dans les feuilles de laitue.",
      "Enrouler et servir frais.",
    ],
  },

  // Snacks
  {
    id: "31",
    name: "Noix mixtes",
    description: "Prêt à manger comme collation saine.",
    image: "/mixed-nuts-snack.jpg",
    calories: 180,
    protein: 6,
    carbs: 8,
    fat: 16,
    category: "snacks",
    prepTime: "0 min",
    ingredients: ["30g de noix mixtes"],
    preparation: "Prêt à manger comme collation saine.",
    detailedDescription: "Ingrédients: Noix mixtes.\nPréparation: Prêt à manger comme collation saine.",
    preparationSteps: ["Mesurer 30g de noix mixtes.", "Servir comme collation prête à manger."],
  },
  {
    id: "32",
    name: "Fruits mixtes",
    description: "Couper et mélanger les fruits. Servir frais.",
    image: "/mixed-fruits-snack.jpg",
    calories: 120,
    protein: 2,
    carbs: 28,
    fat: 1,
    category: "snacks",
    prepTime: "5 min",
    ingredients: ["1 tasse de fruits mixtes"],
    preparation: "Couper et mélanger les fruits. Servir frais.",
    detailedDescription: "Ingrédients: Fruits mixtes.\nPréparation: Couper et mélanger les fruits. Servir frais.",
    preparationSteps: ["Couper 1 tasse de fruits mixtes.", "Mélanger et servir frais."],
  },
  {
    id: "33",
    name: "Carottes et concombres avec de la pâte de tournesol",
    description: "Servir les légumes avec la pâte de tournesol. Prêt à manger.",
    image: "/carrots-cucumbers-with-hummus.jpg",
    calories: 140,
    protein: 4,
    carbs: 16,
    fat: 6,
    category: "snacks",
    prepTime: "5 min",
    ingredients: [
      "½ tasse de baguettes de carottes",
      "½ tasse de baguettes de concombre",
      "2 cuillères à soupe de pâte de tournesol",
    ],
    preparation: "Servir les légumes avec la pâte de tournesol. Prêt à manger.",
    detailedDescription:
      "Ingrédients: Carottes, concombre, pâte de tournesol.\nPréparation: Servir les légumes avec la pâte de tournesol. Prêt à manger.",
    preparationSteps: [
      "Couper les carottes et les concombres en baguettes.",
      "Servir avec 2 cuillères à soupe de pâte de tournesol comme accompagnement.",
    ],
  },
  {
    id: "34",
    name: "Pomme avec du beurre de cacahuète",
    description: "Étaler du beurre de cacahuète sur les tranches de pomme. Servir immédiatement.",
    image: "/apple-with-peanut-butter.jpg",
    calories: 200,
    protein: 7,
    carbs: 24,
    fat: 9,
    category: "snacks",
    prepTime: "5 min",
    ingredients: ["1 pomme", "1 cuillère à soupe de beurre de cacahuète"],
    preparation: "Étaler du beurre de cacahuète sur les tranches de pomme. Servir immédiatement.",
    detailedDescription:
      "Ingrédients: Pomme, beurre de cacahuète.\nPréparation: Étaler du beurre de cacahuète sur les tranches de pomme. Servir immédiatement.",
    preparationSteps: [
      "Couper la pomme.",
      "Étaler 1 cuillère à soupe de beurre de cacahuète sur les tranches.",
      "Servir immédiatement.",
    ],
  },
  {
    id: "35",
    name: "Petit yaourt grec avec des baies",
    description: "Mélanger le yaourt et les baies. Prêt à servir.",
    image: "/greek-yogurt-with-berries-snack.jpg",
    calories: 160,
    protein: 18,
    carbs: 14,
    fat: 2,
    category: "snacks",
    prepTime: "5 min",
    ingredients: ["100g de yaourt grec", "poignée de baies"],
    preparation: "Mélanger le yaourt et les baies. Prêt à servir.",
    detailedDescription:
      "Ingrédients: Yaourt grec, baies.\nPréparation: Mélanger le yaourt et les baies. Prêt à servir.",
    preparationSteps: ["Placer le yaourt dans un bol.", "Ajouter une poignée de baies et mélanger.", "Servir frais."],
  },
  {
    id: "36",
    name: "Œuf bouilli",
    description: "Bouillir l'œuf 7-10 min, éplucher et savourer.",
    image: "/boiled-egg-snack.jpg",
    calories: 78,
    protein: 6,
    carbs: 1,
    fat: 6,
    category: "snacks",
    prepTime: "10 min",
    ingredients: ["1 œuf"],
    preparation: "Bouillir l'œuf 7-10 min, éplucher et savourer.",
    detailedDescription: "Ingrédients: Œuf.\nPréparation: Bouillir l'œuf 7-10 min, éplucher et savourer.",
    preparationSteps: ["Bouillir l'œuf pendant 7-10 minutes.", "Éplucher et manger."],
  },
  {
    id: "37",
    name: "Tranches de kiwi et de banane",
    description: "Couper et mélanger les fruits. Servir frais.",
    image: "/kiwi-and-banana-slices.jpg",
    calories: 110,
    protein: 2,
    carbs: 26,
    fat: 1,
    category: "snacks",
    prepTime: "5 min",
    ingredients: ["1 kiwi", "1 banane"],
    preparation: "Couper et mélanger les fruits. Servir frais.",
    detailedDescription: "Ingrédients: Kiwi, banane.\nPréparation: Couper et mélanger les fruits. Servir frais.",
    preparationSteps: ["Éplucher et couper les tranches de kiwi et de banane.", "Servir frais."],
  },
  {
    id: "38",
    name: "Jus d'orange frais",
    description: "Exprimer pour obtenir du jus frais. Servir frais.",
    image: "/fresh-orange-juice.jpg",
    calories: 85,
    protein: 2,
    carbs: 20,
    fat: 1,
    category: "snacks",
    prepTime: "5 min",
    ingredients: ["1 orange"],
    preparation: "Exprimer pour obtenir du jus frais. Servir frais.",
    detailedDescription: "Ingrédients: Orange.\nPréparation: Exprimer pour obtenir du jus frais. Servir frais.",
    preparationSteps: ["Exprimer 1 orange pour obtenir du jus.", "Servir immédiatement."],
  },
  {
    id: "39",
    name: "Petit pouding de chia",
    description: "Faire reposer les graines de chia dans le lait pendant la nuit. Servir froid.",
    image: "/small-chia-pudding.jpg",
    calories: 180,
    protein: 6,
    carbs: 16,
    fat: 10,
    category: "snacks",
    prepTime: "480 min",
    ingredients: ["2 cuillères à soupe de graines de chia", "100ml de lait"],
    preparation: "Faire reposer les graines de chia dans le lait pendant la nuit. Servir froid.",
    detailedDescription:
      "Ingrédients: Graines de chia, lait.\nPréparation: Faire reposer les graines de chia dans le lait pendant la nuit. Servir froid.",
    preparationSteps: [
      "Faire reposer 2 cuillères à soupe de graines de chia dans 100ml de lait pendant la nuit.",
      "Servir froid.",
    ],
  },
  {
    id: "40",
    name: "Balls énergétiques (Dates et noix)",
    description: "Mélanger et façonner en boules. Servir comme collation.",
    image: "/energy-balls-dates-nuts.jpg",
    calories: 140,
    protein: 4,
    carbs: 18,
    fat: 6,
    category: "snacks",
    prepTime: "10 min",
    ingredients: ["3 dates", "15g de noix"],
    preparation: "Mélanger et façonner en boules. Servir comme collation.",
    detailedDescription:
      "Ingrédients: Dates, noix.\nPréparation: Mélanger et façonner en boules. Servir comme collation.",
    preparationSteps: [
      "Mélanger 3 dates avec 15g de noix jusqu'à obtenir une consistance lisse.",
      "Former de petites boules.",
      "Servir comme collation.",
    ],
  },
]

const CATEGORIES = [
  { id: "all", label: "Tous" },
  { id: "breakfast", label: "Petit-déjeuner" },
  { id: "lunch", label: "Déjeuner" },
  { id: "dinner", label: "Dîner" },
  { id: "snacks", label: "Collations" },
]

interface HealthyRecipesProps {
  onAddRecipe?: (recipe: Recipe) => void
}

export function HealthyRecipes({ onAddRecipe }: HealthyRecipesProps) {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [expandedSteps, setExpandedSteps] = useState(false)

  const filteredRecipes = RECIPES.filter((recipe) => {
    const matchesCategory = selectedCategory === "all" || recipe.category === selectedCategory
    const matchesSearch =
      recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl">Recettes saines</CardTitle>
          <CardDescription>Découvrez des recettes délicieuses et nutritives adaptées à vos objectifs</CardDescription>
        </CardHeader>
      </Card>

      {/* Search and Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Rechercher une recette..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="rounded-full"
            >
              {category.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <Card key={recipe.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
            {/* Recipe Image */}
            <div className="relative h-44 overflow-hidden bg-muted rounded-t-lg">
              <img
                src={recipe.image || "/placeholder.svg"}
                alt={recipe.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
              <Badge className="absolute top-3 right-3 bg-primary/90 hover:bg-primary">{recipe.prepTime}</Badge>
            </div>

            <CardContent className="p-4 space-y-3">
              {/* Recipe Name */}
              <div>
                <h3 className="text-lg font-semibold text-foreground line-clamp-2">{recipe.name}</h3>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground line-clamp-2">{recipe.description}</p>

              {/* Nutrition Info */}
              <div className="bg-muted rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span className="font-medium">{recipe.calories} kcal</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Beef className="w-4 h-4 text-red-500" />
                    <span className="font-medium">{recipe.protein}g</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Wheat className="w-4 h-4 text-yellow-600" />
                    <span className="font-medium">{recipe.carbs}g</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplet className="w-4 h-4 text-blue-500" />
                    <span className="font-medium">{recipe.fat}g</span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-2">
                <Button onClick={() => setSelectedRecipe(recipe)} variant="outline" className="flex-1 rounded-lg h-10">
                  Voir les détails
                </Button>
                <Button
                  onClick={() => onAddRecipe?.(recipe)}
                  className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold rounded-lg h-10"
                >
                  Ajouter au plan
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredRecipes.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <p className="text-muted-foreground mb-2">Aucune recette trouvée</p>
            <p className="text-sm text-muted-foreground">Essayez une autre recherche ou catégorie</p>
          </CardContent>
        </Card>
      )}

      <Dialog open={!!selectedRecipe} onOpenChange={(open) => !open && setSelectedRecipe(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedRecipe && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <DialogTitle className="text-2xl">{selectedRecipe.name}</DialogTitle>
                    <DialogDescription className="mt-2">{selectedRecipe.description}</DialogDescription>
                  </div>
                  <button
                    onClick={() => setSelectedRecipe(null)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                {/* Recipe Image */}
                <div className="relative h-64 overflow-hidden rounded-lg">
                  <img
                    src={selectedRecipe.image || "/placeholder.svg"}
                    alt={selectedRecipe.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Nutrition Summary */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Flame className="w-4 h-4 text-orange-500" />
                    </div>
                    <p className="text-sm font-semibold">{selectedRecipe.calories}</p>
                    <p className="text-xs text-muted-foreground">kcal</p>
                  </div>
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Beef className="w-4 h-4 text-red-500" />
                    </div>
                    <p className="text-sm font-semibold">{selectedRecipe.protein}g</p>
                    <p className="text-xs text-muted-foreground">Protéines</p>
                  </div>
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Wheat className="w-4 h-4 text-yellow-600" />
                    </div>
                    <p className="text-sm font-semibold">{selectedRecipe.carbs}g</p>
                    <p className="text-xs text-muted-foreground">Glucides</p>
                  </div>
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Droplet className="w-4 h-4 text-blue-500" />
                    </div>
                    <p className="text-sm font-semibold">{selectedRecipe.fat}g</p>
                    <p className="text-xs text-muted-foreground">Lipides</p>
                  </div>
                </div>

                {/* Ingredients */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">Ingrédients</h3>
                  <ul className="space-y-2">
                    {selectedRecipe.ingredients.map((ingredient, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span className="text-muted-foreground">{ingredient}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    onClick={() => setExpandedSteps(!expandedSteps)}
                    className="w-full flex items-center justify-between p-3 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors mb-3"
                  >
                    <h3 className="font-semibold text-lg">Étapes de préparation</h3>
                    {expandedSteps ? (
                      <ChevronUp className="w-5 h-5 text-primary" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-primary" />
                    )}
                  </button>

                  {expandedSteps && (
                    <div className="space-y-3 pl-4 border-l-2 border-primary/30">
                      {selectedRecipe.preparationSteps.map((step, index) => (
                        <div key={index} className="flex gap-3">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                            {index + 1}
                          </div>
                          <p className="text-muted-foreground leading-relaxed pt-0.5">{step}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add to Plan Button */}
                <Button
                  onClick={() => {
                    onAddRecipe?.(selectedRecipe)
                    setSelectedRecipe(null)
                  }}
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold rounded-lg h-12"
                >
                  Ajouter à mon plan
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
