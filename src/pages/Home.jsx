import React, { useMemo } from 'react'
import ProductCard from '../components/ProductCard'
import AddProductForm from '../components/AddProductForm'


export default function Home({ products, setProducts, setSelected }) {
const categories = useMemo(() => ['All', ...Array.from(new Set(products.map(p=>p.category)))], [products])
const total = products.reduce((acc,p)=>acc + p.price * p.quantity, 0)


function changeQty(id, delta) {
setProducts(prev => prev.map(p => p.id === id ? {...p, quantity: Math.max(0, p.quantity + delta)} : p))
}
function addToCart(id) { changeQty(id, 1) }

return (
    <div>
        <div className="flex gap-3 items-center">
            <div className="ml-auto text-sm">Overall total: <strong>₱{total.toLocaleString()}</strong></div>
        </div>
        <div className="mt-3 space-y-3">
            {products.map(p => (
            <ProductCard key={p.id} product={p} onChangeQty={changeQty} onOpen={setSelected} onAddToCart={addToCart} />
            ))}
        </div>
    </div>
)
}