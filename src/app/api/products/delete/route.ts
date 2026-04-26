import { prisma } from "@/lib/prisma"
import { unlink } from "fs/promises"
import path from "path"

export async function POST(req:Request){

 const {id,image}=await req.json()

 const filePath=path.join(process.cwd(),"public",image)

 await unlink(filePath)

 await prisma.product.delete({
  where:{id}
 })

 return Response.json({success:true})

}