import { NextResponse } from "next/server"
import { checkAdmin, generateToken } from "@/lib/auth"

export async function POST(req: Request) {

 const { email, password } = await req.json()

 const isAdmin = checkAdmin(email, password)

 if (!isAdmin) {
  return NextResponse.json(
   { error: "Invalid credentials" },
   { status: 401 }
  )
 }

 const token = generateToken(email)

 return NextResponse.json({
  success: true,
  token
 })

}