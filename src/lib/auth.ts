import jwt from "jsonwebtoken"

export function checkAdmin(email: string, password: string) {

 if (
  email === process.env.ADMIN_EMAIL &&
  password === process.env.ADMIN_PASSWORD
 ) {
  return true
 }

 return false
}

export function generateToken(email: string) {

 const token = jwt.sign(
  { email },
  process.env.JWT_SECRET as string,
  { expiresIn: "7d" }
 )

 return token
}