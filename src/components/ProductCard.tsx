"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { ShoppingCart } from "lucide-react"
import { ProductImage } from "./ProductImage"

interface Product {
  id: string
  code: string
  name: string
  description?: string
  price: number
  regularPrice?: number
  mainImage?: string
  images: string[]
  inStock: boolean
  category: {
    id: string
    name: string
  }
  categoryWeightDiscounts?: Array<{
    id: string
    minWeight: number
    productDiscounts: Array<{
      discountPrice: number
    }>
  }>
  weightDiscounts?: Array<{
    id: string
    minWeight: number
    price: number
  }>
}

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [uptoPrice, setUptoPrice] = useState<number | null>(null)
  const [isLoadingUptoPrice, setIsLoadingUptoPrice] = useState(true)

  // Calculate discount percentage
  const discountPercentage = product.regularPrice && product.regularPrice > product.price
    ? Math.round(((product.regularPrice - product.price) / product.regularPrice) * 100)
    : 0

  // Calculate upto price based on weight discounts
  useEffect(() => {
    const calculateUptoPrice = async () => {
      setIsLoadingUptoPrice(true)
      
      // Simulate API call delay for better UX
      await new Promise(resolve => setTimeout(resolve, 800))
      
      let lowestPrice = product.price
      
      // Check category weight discounts
      if (product.categoryWeightDiscounts && product.categoryWeightDiscounts.length > 0) {
        for (const categoryDiscount of product.categoryWeightDiscounts) {
          for (const productDiscount of categoryDiscount.productDiscounts) {
            if (productDiscount.discountPrice < lowestPrice) {
              lowestPrice = productDiscount.discountPrice
            }
          }
        }
      }
      
      // Check product weight discounts
      if (product.weightDiscounts && product.weightDiscounts.length > 0) {
        for (const weightDiscount of product.weightDiscounts) {
          if (weightDiscount.price < lowestPrice) {
            lowestPrice = weightDiscount.price
          }
        }
      }
      
      // Only show upto price if it's actually lower than current price
      if (lowestPrice < product.price) {
        setUptoPrice(lowestPrice)
      } else {
        setUptoPrice(null)
      }
      
      setIsLoadingUptoPrice(false)
    }

    calculateUptoPrice()
  }, [product])

  const truncateName = (name: string, maxLength: number = 50) => {
    return name.length > maxLength ? name.substring(0, maxLength) + "..." : name
  }

  return (
    <Card className="group relative overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
      <div className="relative aspect-square overflow-hidden">
        {product.mainImage ? (
          <div className="relative w-full h-full">
            <ProductImage
              src={product.mainImage}
              alt={product.name}
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={false}
            />
            {/* Debug info - remove this later */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-xs p-1 truncate">
              {product.mainImage}
            </div>
          </div>
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-2 bg-gray-200 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-gray-400 text-xs">No Image</span>
            </div>
          </div>
        )}
        
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <Badge 
            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white border-0"
            variant="destructive"
          >
            -{discountPercentage}%
          </Badge>
        )}
      </div>

      <CardContent className="p-4 space-y-3">
        {/* Product Name and Category */}
        <div className="space-y-1">
          <h3 className="font-medium text-gray-900 text-sm leading-tight">
            {truncateName(product.name)}
          </h3>
          <p className="text-xs text-gray-500">{product.category.name}</p>
        </div>

        {/* Pricing */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              ₹{product.price.toFixed(2)}
            </span>
            {product.regularPrice && product.regularPrice > product.price && (
              <span className="text-sm text-gray-500 line-through">
                ₹{product.regularPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Upto Price Badge */}
          {uptoPrice && uptoPrice < product.price && (
            <div className="flex items-center gap-1">
              {isLoadingUptoPrice ? (
                <Skeleton className="h-5 w-20 bg-green-100" />
              ) : (
                <Badge 
                  className="bg-green-100 text-green-800 border-green-200 text-xs px-2 py-1"
                  variant="secondary"
                >
                  Get upto ₹{uptoPrice.toFixed(2)}
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button 
          className="w-full bg-[#168e2d] hover:bg-[#137a26] text-white border-0"
          onClick={() => onAddToCart?.(product)}
          disabled={!product.inStock}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </Button>
      </CardContent>
    </Card>
  )
}

