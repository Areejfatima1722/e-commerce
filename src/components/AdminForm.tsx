"use client"

import { useState } from "react"

export default function AdminForm(){

 const [name,setName]=useState("")
 const [price,setPrice]=useState("")
 const [file,setFile]=useState<File | null>(null)

 const submit=async()=>{

  const form=new FormData()

  form.append("name",name)
  form.append("price",price)
  if(file) form.append("image",file)

  await fetch("/api/products",{
   method:"POST",
   body:form
  })

  location.reload()
 }

 return(

  <div className="space-y-4">

   <input
    placeholder="Product Name"
    onChange={(e)=>setName(e.target.value)}
    className="text-white p-2"
   />

   <input
    placeholder="Price"
    onChange={(e)=>setPrice(e.target.value)}
    className="text-white p-2"
   />

   <input
    type="file"
    onChange={(e)=>setFile(e.target.files?.[0]||null)}
   />

   <button
    onClick={submit}
    className="bg-blue text-white px-4 py-2"
   >
    Add Product
   </button>

  </div>
 )
}