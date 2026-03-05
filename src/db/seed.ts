import { prisma } from "@/db"
import sampleData from "./sample-data"





async function main() {

    await prisma.product.deleteMany()

    await prisma.product.createMany({data:sampleData.products})

    console.log('Database seeded succesfully!')
}


main()