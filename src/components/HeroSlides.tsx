"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Slide {
  id: string
  image: string
  title: string
  subtitle?: string
  buttonText?: string
  buttonLink?: string
  badge?: string
}

interface HeroSlidesProps {
  slides: Slide[]
}

export function HeroSlides({ slides }: HeroSlidesProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [])

  if (!slides || slides.length === 0) {
    return null
  }

  const currentSlideData = slides[currentSlide]

  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
      {/* Main Slide */}
      <div className="relative w-full h-full">
        <Image
          src={currentSlideData.image}
          alt={currentSlideData.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              {currentSlideData.badge && (
                <Badge className="mb-4 bg-[#168e2d] hover:bg-[#137a26] text-white border-0">
                  {currentSlideData.badge}
                </Badge>
              )}
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                {currentSlideData.title}
              </h1>
              
              {currentSlideData.subtitle && (
                <p className="text-lg md:text-xl text-white/90 mb-6 leading-relaxed">
                  {currentSlideData.subtitle}
                </p>
              )}
              
              {currentSlideData.buttonText && currentSlideData.buttonLink && (
                <Button 
                  size="lg"
                  className="bg-[#168e2d] hover:bg-[#137a26] text-white border-0 px-8 py-3 text-lg"
                  onClick={() => window.open(currentSlideData.buttonLink, '_blank')}
                >
                  {currentSlideData.buttonText}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 border border-white/30 text-white rounded-full p-2 transition-all duration-300"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 border border-white/30 text-white rounded-full p-2 transition-all duration-300"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
      
      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-[#168e2d] w-8' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}

