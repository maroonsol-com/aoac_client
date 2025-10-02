import { NextResponse } from "next/server"
import { productPrisma } from "@/lib/db"

export async function GET() {
  try {
    // Fetch featured products (you can modify the criteria as needed)
    const products = await productPrisma.product.findMany({
      where: {
        approved: true,
        inStock: true,
        // You can add more criteria here for "featured" products
        // For example: featured: true, or based on sales, ratings, etc.
      },
      include: {
        category: {
          select: {
            id: true,
            name: true
          }
        },
        discountPrices: {
          include: {
            discount: {
              select: {
                id: true,
                minWeight: true
              }
            }
          }
        },
        weightDiscounts: {
          select: {
            id: true,
            minWeight: true,
            price: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 12 // Limit to 12 featured products
    })

    // Transform the data to match the frontend interface
    const transformedProducts = products.map(product => ({
      id: product.id,
      code: product.code,
      name: product.name,
      description: product.description,
      price: product.price,
      regularPrice: product.regularPrice,
      mainImage: product.mainImage,
      images: product.images,
      inStock: product.inStock,
      category: product.category,
      categoryWeightDiscounts: product.discountPrices.map(dp => ({
        id: dp.discount.id,
        minWeight: dp.discount.minWeight,
        productDiscounts: [{
          discountPrice: dp.discountPrice
        }]
      })),
      weightDiscounts: product.weightDiscounts
    }))

    return NextResponse.json({
      success: true,
      data: transformedProducts
    })
  } catch (error) {
    console.error("Error fetching featured products:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch featured products"
      },
      { status: 500 }
    )
  }
}
