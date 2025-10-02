"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { HeroSlides } from "@/components/HeroSlides"
import { CategoryProducts } from "@/components/CategoryProducts"

export default function Home() {
  const searchParams = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>()

  useEffect(() => {
    const category = searchParams.get('category')
    setSelectedCategory(category || undefined)
  }, [searchParams])

  // Mock slides data - replace with actual data from your CMS/API
  const slides = [
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Summer Sale is Here!",
      subtitle: "Get up to 50% off on all electronics and fashion items. Limited time offer!",
      buttonText: "Shop Now",
      buttonLink: "/deals",
      badge: "50% OFF"
    },
    {
      id: "2", 
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "New Arrivals",
      subtitle: "Discover the latest trends in fashion, electronics, and home decor.",
      buttonText: "Explore",
      buttonLink: "/new-arrivals",
      badge: "NEW"
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80", 
      title: "Free Shipping",
      subtitle: "Enjoy free shipping on all orders over ₹500. No minimum purchase required!",
      buttonText: "Learn More",
      buttonLink: "/shipping",
      badge: "FREE"
    }
  ]

  const handleAddToCart = (product: any) => {
    // TODO: Implement add to cart functionality
    console.log("Adding to cart:", product)
  }

  const handleCategoryChange = (categoryId: string | undefined) => {
    setSelectedCategory(categoryId)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Slides Section */}
        <HeroSlides slides={slides} />
        
        {/* Category Products Section */}
        <CategoryProducts 
          selectedCategory={selectedCategory}
          onAddToCart={handleAddToCart}
          onCategoryChange={handleCategoryChange}
        />
      </main>
      
      <Footer />
    </div>
  )
}
