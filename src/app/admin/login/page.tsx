"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Login() {

 const router = useRouter()

 const [email,setEmail]=useState("")
 const [password,setPassword]=useState("")

 const login = async ()=>{

  const res = await fetch("/api/auth",{
   method:"POST",
   body:JSON.stringify({email,password})
  })

  if(res.ok){
   router.push("/admin/dashboard")
  }

 }

 return (

  <div className="flex justify-center mt-40">

   <div className="bg-gray-900 p-8 rounded">

    <input
     placeholder="email"
     className="block mb-4 p-2 text-white"
     onChange={(e)=>setEmail(e.target.value)}
    />

    <input
     type="password"
     placeholder="password"
     className="block mb-4 p-2 text-white"
     onChange={(e)=>setPassword(e.target.value)}
    />

    <button
     onClick={login}
     className="bg-white text-black px-4 py-2"
    >
     Login
    </button>

   </div>

  </div>
 )
}