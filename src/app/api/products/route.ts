import { prisma } from "@/lib/prisma"
import { writeFile } from "fs/promises"
import { NextResponse } from "next/server"
import path from "path"

export async function POST(req:Request){

 const data = await req.formData()

 const name = data.get("name") as string
 const price = Number(data.get("price"))
 const file = data.get("image") as File

 const bytes = await file.arrayBuffer()
 const buffer = Buffer.from(bytes)

 const filename = Date.now()+file.name
 const filepath = path.join(process.cwd(),"public/uploads",filename)

 await writeFile(filepath,buffer)

 const product = await prisma.product.create({
  data:{
   name,
   price,
   image:"/uploads/"+filename
  }
 })

 return NextResponse.json(product)

}