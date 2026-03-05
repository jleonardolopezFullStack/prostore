'use server'

import { prisma } from "@/db"
import { convertToPlainObject } from "../utils"
import { LATEST_PRODUCTS_LIMIT } from "../constants"
import { Product } from "@/types"





//Get lastest products
export async function getLatestProducts(){
   const data = await prisma.product.findMany({take:LATEST_PRODUCTS_LIMIT, orderBy:{createdAt:'desc'},})
const lastestProducts: Product[] = data.map((product) => ({
  ...product,
  price: product.price.toString(),
  rating: product.rating.toString(),
}));
   return convertToPlainObject(lastestProducts) 

}

  // Get single product by it's slug

  export async function getProductBySlug(slug:string){
   return await prisma.product.findFirst({
      where: {slug:slug}
   })
  }