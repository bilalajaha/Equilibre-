"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Loader2, Scan, AlertCircle, CheckCircle } from "lucide-react"

interface BarcodeScannerModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddFood: (food: any) => void
}

export function BarcodeScannerModal({ open, onOpenChange, onAddFood }: BarcodeScannerModalProps) {
  const [barcode, setBarcode] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [productData, setProductData] = useState<any>(null)
  const [error, setError] = useState("")
  const [quantity, setQuantity] = useState("100")

  const scanBarcode = async () => {
    if (!barcode.trim()) {
      setError("Veuillez entrer un code-barres")
      return
    }

    setIsLoading(true)
    setError("")
    setProductData(null)

    try {
      // Call Open Food Facts API
      const response = await fetch(`https://world.openfoodfacts.org/api/v0/product/${barcode}.json`)
      const data = await response.json()

      if (data.status === 1 && data.product) {
        const product = data.product
        const nutriments = product.nutriments || {}

        setProductData({
          name: product.product_name || "Produit inconnu",
          brand: product.brands || "",
          calories: nutriments["energy-kcal_100g"] || nutriments["energy-kcal"] || 0,
          protein: nutriments.proteins_100g || nutriments.proteins || 0,
          carbs: nutriments.carbohydrates_100g || nutriments.carbohydrates || 0,
          fat: nutriments.fat_100g || nutriments.fat || 0,
          fiber: nutriments.fiber_100g || nutriments.fiber || 0,
          sugar: nutriments.sugars_100g || nutriments.sugars || 0,
          image: product.image_url || "",
        })
      } else {
        setError("Produit non trouvé dans la base de données. Veuillez essayer un autre code-barres.")
      }
    } catch (err) {
      setError("Erreur lors de la recherche du produit. Vérifiez votre connexion internet.")
    } finally {
      setIsLoading(false)
    }
  }

  const addToLog = () => {
    if (!productData) return

    const quantityNum = Number.parseFloat(quantity) || 100
    const multiplier = quantityNum / 100

    const foodEntry = {
      name: `${productData.name}${productData.brand ? ` (${productData.brand})` : ""}`,
      calories: Math.round(productData.calories * multiplier),
      protein: Math.round(productData.protein * multiplier * 10) / 10,
      carbs: Math.round(productData.carbs * multiplier * 10) / 10,
      fat: Math.round(productData.fat * multiplier * 10) / 10,
      fiber: Math.round(productData.fiber * multiplier * 10) / 10,
      sugar: Math.round(productData.sugar * multiplier * 10) / 10,
      quantity: `${quantity}g`,
    }

    onAddFood(foodEntry)
    handleClose()
  }

  const handleClose = () => {
    setBarcode("")
    setProductData(null)
    setError("")
    setQuantity("100")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Scan className="w-5 h-5" />
            Scanner un code-barres
          </DialogTitle>
          <DialogDescription>
            Entrez le code-barres du produit pour récupérer automatiquement ses informations nutritionnelles
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="barcode">Code-barres</Label>
            <div className="flex gap-2">
              <Input
                id="barcode"
                placeholder="Ex: 3017620422003"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && scanBarcode()}
                disabled={isLoading}
              />
              <Button onClick={scanBarcode} disabled={isLoading || !barcode.trim()}>
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Recherche...
                  </>
                ) : (
                  <>
                    <Scan className="w-4 h-4 mr-2" />
                    Scanner
                  </>
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">Entrez le code-barres à 8, 12 ou 13 chiffres du produit</p>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-800">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {productData && (
            <div className="space-y-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-3 text-green-800">
                <CheckCircle className="w-5 h-5" />
                <p className="font-semibold">Produit trouvé !</p>
              </div>

              <div className="flex gap-4">
                {productData.image && (
                  <img
                    src={productData.image || "/placeholder.svg"}
                    alt={productData.name}
                    className="w-24 h-24 object-cover rounded-lg border"
                  />
                )}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{productData.name}</h3>
                  {productData.brand && <p className="text-sm text-muted-foreground">{productData.brand}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantité (grammes)</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="100"
                />
                <p className="text-xs text-muted-foreground">
                  Les valeurs nutritionnelles sont calculées pour 100g. Ajustez la quantité selon votre portion.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 border-t">
                <div className="text-center p-3 bg-white rounded-lg border">
                  <p className="text-2xl font-bold text-primary">
                    {Math.round(productData.calories * (Number.parseFloat(quantity) / 100))}
                  </p>
                  <p className="text-xs text-muted-foreground">Calories</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border">
                  <p className="text-2xl font-bold text-secondary">
                    {Math.round(productData.protein * (Number.parseFloat(quantity) / 100) * 10) / 10}g
                  </p>
                  <p className="text-xs text-muted-foreground">Protéines</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border">
                  <p className="text-2xl font-bold text-accent">
                    {Math.round(productData.carbs * (Number.parseFloat(quantity) / 100) * 10) / 10}g
                  </p>
                  <p className="text-xs text-muted-foreground">Glucides</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border">
                  <p className="text-2xl font-bold">
                    {Math.round(productData.fat * (Number.parseFloat(quantity) / 100) * 10) / 10}g
                  </p>
                  <p className="text-xs text-muted-foreground">Lipides</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border">
                  <p className="text-2xl font-bold text-green-600">
                    {Math.round(productData.fiber * (Number.parseFloat(quantity) / 100) * 10) / 10}g
                  </p>
                  <p className="text-xs text-muted-foreground">Fibres</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border">
                  <p className="text-2xl font-bold text-orange-600">
                    {Math.round(productData.sugar * (Number.parseFloat(quantity) / 100) * 10) / 10}g
                  </p>
                  <p className="text-xs text-muted-foreground">Sucres</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Annuler
          </Button>
          {productData && <Button onClick={addToLog}>Ajouter au journal</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
