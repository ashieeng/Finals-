import React from 'react'


export default function ProductCard({ product, onChangeQty, onOpen, onAddToCart }) {
const subtotal = product.price * product.quantity
const low = product.quantity < 5
return (
    <div className="border rounded-lg p-4 flex gap-4 items-start">
        <img src={product.image} alt="" className="w-40 h-28 object-cover rounded" />
        <div className="flex-1">
         <div className="flex justify-between">
                <div>
                 <h3 className="font-semibold">{product.name}</h3>
                 <div className="text-sm text-gray-500">{product.category} • Rating: {product.rating}</div>
                </div>
            <div className="text-right">₱{product.price.toLocaleString()}</div>
        </div>
        <p className="mt-2 text-sm text-gray-700 line-clamp-2">{product.description}</p>
        <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-2">
                <button onClick={()=>onChangeQty(product.id, -1)} className="px-2 py-1 border rounded">-</button>
                <div className="px-3 py-1 border rounded">{product.quantity}</div>
                <button onClick={()=>onChangeQty(product.id, +1)} className="px-2 py-1 border rounded">+</button>
            </div>
                <button onClick={()=>onAddToCart(product.id)} className="px-3 py-1 bg-blue-600 text-white rounded">Add to Cart</button>
                <button onClick={()=>onOpen(product)} className="px-3 py-1 border rounded">Details</button>
            <div className={`ml-auto px-3 py-1 rounded ${low ? 'bg-red-100 text-red-700' : 'bg-green-50 text-green-700'}`}>Subtotal: ₱{subtotal.toLocaleString()}</div>
        </div>
    </div>
    </div>
  )
}