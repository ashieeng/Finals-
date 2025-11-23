import React from 'react'
import { useParams, Link } from 'react-router-dom'


export default function ProductPage({ products }) {
    const { id } = useParams()
    const product = products.find(p => p.id === id)
    if(!product) return (
    <div className="p-4">
        <p>Product not found.</p>
        <Link to="/">Back</Link>
    </div>
    )
    return (
    <div className="p-4">
        <h2 className="text-2xl font-semibold">{product.name}</h2>
        <div className="mt-3 flex gap-4">
            <img src={product.image} alt="" className="w-72 h-48 object-cover rounded" />
            <div>
                <p className="text-sm text-gray-600">Category: {product.category} • Rating: {product.rating}</p>
                <p className="mt-2">{product.description}</p>
                <p className="mt-2"><strong>Specification:</strong> {product.specification}</p>
                <p className="mt-2">Price: ₱{product.price.toLocaleString()}</p>
                <p className="mt-1">Quantity: {product.quantity}</p>
                <div className="mt-4"><Link to="/" className="px-3 py-1 border rounded">Back</Link></div>
            </div>
        </div>
    </div>
)}