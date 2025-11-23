import React, { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import AddProductForm from './components/AddProductForm'
import ProductDetailsModal from './components/ProductDetailsModal'
import { load, save } from './lib/storage'


const DEFAULT_PRODUCTS = [
    { id: 'p1', image: '', name: 'Wireless Headphones', category: 'Audio', description: 'Comfortable over-ear Bluetooth headphones with active noise cancellation.', specification: 'Bluetooth 5.2, 30h battery, ANC', rating: 4.5, price: 1299, quantity: 3 },
    { id: 'p2', image: '', name: 'Mechanical Keyboard', category: 'Peripherals', description: 'RGB mechanical keyboard with hot-swappable switches.', specification: 'Hot-swap, 75% layout, PBT keycaps', rating: 4.7, price: 2599, quantity: 12 },
    { id: 'p3', image: '', name: 'USB-C Charger 65W', category: 'Accessories', description: 'Fast-charging USB-C PD adapter for laptops and phones.', specification: '65W PD, foldable plug', rating: 4.2, price: 899, quantity: 6 },
]


export default function App(){
    const [products, setProducts] = useState(() => load('products_v2', DEFAULT_PRODUCTS))
    const [selected, setSelected] = useState(null)

useEffect(()=> save('products_v2', products), [products])

function addProduct(p){ setProducts(prev => [p, ...prev]) }

return (
    <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
            <header className="mb-6 flex justify-between items-center">
                <h1 className="text-3xl font-bold"><Link to="/">Product Management App</Link></h1>
                <nav className="text-sm"><Link to="/">Home</Link></nav>
            </header>


            <main>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <Routes>
                        <Route path="/" element={<Home products={products} setProducts={setProducts} setSelected={setSelected} />} />
                        <Route path="/product/:id" element={<ProductPage products={products} />} />
                        </Routes>
                    </div>
                    <aside>
                        <AddProductForm onAdd={addProduct} />
                    </aside>
                </div>
            </main>

            <ProductDetailsModal product={selected} onClose={()=>setSelected(null)} />
            <footer className="mt-8 text-xs text-gray-500">Built from rubric: /mnt/data/BSCS final.pdf</footer>
        </div>
    </div>
)}