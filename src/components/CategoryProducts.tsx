"use client"

import { useState, useEffect } from "react"
import { ProductCard } from "./ProductCard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { ChevronRight, Grid, List } from "lucide-react"

interface Category {
  id: string
  name: string
}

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

interface CategoryProductsProps {
  selectedCategory?: string
  onAddToCart?: (product: Product) => void
  onCategoryChange?: (categoryId: string | undefined) => void
}

export function CategoryProducts({ selectedCategory, onAddToCart, onCategoryChange }: CategoryProductsProps) {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  // Fetch real data from API
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      
      try {
        // Fetch categories and products in parallel
        const [categoriesResponse, productsResponse] = await Promise.all([
          fetch('/api/categories'),
          selectedCategory 
            ? fetch(`/api/products?categoryId=${selectedCategory}`)
            : fetch('/api/products/featured')
        ])

        const [categoriesData, productsData] = await Promise.all([
          categoriesResponse.json(),
          productsResponse.json()
        ])

        if (categoriesData.success) {
          setCategories(categoriesData.data)
        }

        if (productsData.success) {
          setProducts(productsData.data)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
        // Fallback to empty arrays on error
        setCategories([])
        setProducts([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [selectedCategory])

  const filteredProducts = selectedCategory 
    ? products.filter(product => product.category.id === selectedCategory)
    : products

  const ProductSkeleton = () => (
    <div className="space-y-3">
      <Skeleton className="aspect-square w-full rounded-lg" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  )

  return (
    <div className="relative -mt-20 z-10 bg-white rounded-t-3xl shadow-lg">
      <div className="container mx-auto px-4 py-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {selectedCategory 
                ? categories.find(cat => cat.id === selectedCategory)?.name + " Products"
                : "Featured Products"
              }
            </h2>
            <p className="text-gray-600">
              Discover amazing products at unbeatable prices
            </p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            {/* View Mode Toggle */}
            <div className="flex items-center space-x-1 border rounded-lg p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className={viewMode === "grid" ? "bg-[#168e2d] hover:bg-[#137a26]" : ""}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className={viewMode === "list" ? "bg-[#168e2d] hover:bg-[#137a26]" : ""}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Button
            variant={!selectedCategory ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange?.(undefined)}
            className={!selectedCategory ? "bg-[#168e2d] hover:bg-[#137a26]" : ""}
          >
            All Products
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => onCategoryChange?.(category.id)}
              className={selectedCategory === category.id ? "bg-[#168e2d] hover:bg-[#137a26]" : ""}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className={`grid gap-6 ${
            viewMode === "grid" 
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
              : "grid-cols-1"
          }`}>
            {Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === "grid" 
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
              : "grid-cols-1"
          }`}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {!isLoading && filteredProducts.length > 0 && (
          <div className="text-center mt-8">
            <Button 
              variant="outline" 
              size="lg"
              className="border-[#168e2d] text-[#168e2d] hover:bg-[#168e2d] hover:text-white"
            >
              Load More Products
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}

        {/* No Products Message */}
        {!isLoading && filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Grid className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-gray-600">
              Try selecting a different category or check back later for new products.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

