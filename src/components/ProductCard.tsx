type Props = {
 name: string
 price: number
 image: string
}

export default function ProductCard({ name, price, image }: Props) {
 return (
  <div className="bg-gray-900 p-4 rounded-lg">
   <img
    src={image}
    className="w-full h-48 object-cover rounded"
   />

   <h2 className="mt-2 text-lg">{name}</h2>

   <p className="text-green-400">${price}</p>
  </div>
 )
}