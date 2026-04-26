import { prisma } from "@/lib/prisma"
import ProductCard from "@/components/ProductCard"

export default async function Home() {

 const products = await prisma.product.findMany({
  orderBy: { createdAt: "desc" }
 })

 return (
  <main className="p-10 grid grid-cols-4 gap-6">

   {products.map((p) => (
    <ProductCard
     key={p.id}
     name={p.name}
     price={p.price}
     image={p.image}
    />
   ))}

  </main>
 )
}