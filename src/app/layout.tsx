import "./globals.css"
import Navbar from "@/components/Navbar"

export default function RootLayout({
 children,
}: {
 children: React.ReactNode
}) {
 return (
  <html lang="en">
   <body className="bg-blue text-black">
    <Navbar />
    {children}
   </body>
  </html>
 )
}