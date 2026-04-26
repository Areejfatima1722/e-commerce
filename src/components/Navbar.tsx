import Link from "next/link"

export default function Navbar() {
 return (
  <nav className="bg-gray-900 border-b border-black-800 px-8 py-4 flex justify-between">
   <h1 className="bg-white text-xl font-bold">AI STORE</h1>

   <div className="flex gap-6">
    <Link href="/">Home</Link>
    <Link href="/admin/login">Admin</Link>
   </div>
  </nav>
 )
}