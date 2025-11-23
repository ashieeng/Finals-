import React from 'react'


export default function ProductDetailsModal({ product, onClose }) {
if(!product) return null
return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
        <div className="bg-white max-w-2xl w-full rounded p-4">
         <div className="flex gap-4">
            <img src={product.image} alt="" className="w-48 h-32 object-cover rounded" />
         <div className="flex-1">
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <div className="text-sm text-gray-600">{product.category} • Rating: {product.rating}</div>
            <p className="mt-2 text-gray-700">{product.description}</p>
            <p className="mt-2 text-sm"><strong>Specification:</strong> {product.specification}</p>
            <p className="mt-2 text-sm">Price: ₱{product.price.toLocaleString()}</p>
            <p className="mt-1 text-sm">Quantity: {product.quantity}</p>
         </div>
            </div>
                <div className="mt-4 text-right">
                    <button onClick={onClose} className="px-3 py-1 border rounded">Close</button>
                </div>
        </div>
    </div>
)}