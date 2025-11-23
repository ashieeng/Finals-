import React, { useState } from 'react'

return (
    <form onSubmit={submit} className="space-y-3 p-4 border rounded">
        <h3 className="font-semibold">Add New Product</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div>
            <label className="block text-sm">Image (URL or upload)</label>
            <input value={form.image} onChange={e=>setForm({...form,image:e.target.value})} className="w-full border px-2 py-1 rounded" placeholder="https://... or upload below" />
            <input type="file" accept="image/*" onChange={handleFile} className="mt-1" />
            {errors.image && <div className="text-red-600 text-sm">{errors.image}</div>}
        </div>
            <div>
                <label className="block text-sm">Product Name</label>
                <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full border px-2 py-1 rounded" />
                {errors.name && <div className="text-red-600 text-sm">{errors.name}</div>}
            </div>
        <div>
            <label className="block text-sm">Category</label>
            <input value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="w-full border px-2 py-1 rounded" />
            {errors.category && <div className="text-red-600 text-sm">{errors.category}</div>}
        </div>
            <div>
                <label className="block text-sm">Rating</label>
                <input type="number" step="0.1" value={form.rating} onChange={e=>setForm({...form,rating:e.target.value})} className="w-full border px-2 py-1 rounded" />
                {errors.rating && <div className="text-red-600 text-sm">{errors.rating}</div>}
            </div>
        <div className="md:col-span-2">
            <label className="block text-sm">Description</label>
            <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="w-full border px-2 py-1 rounded" rows={2} />
            {errors.description && <div className="text-red-600 text-sm">{errors.description}</div>}
        </div>
            <div>
                <label className="block text-sm">Specification</label>
                <input value={form.specification} onChange={e=>setForm({...form,specification:e.target.value})} className="w-full border px-2 py-1 rounded" />
                {errors.specification && <div className="text-red-600 text-sm">{errors.specification}</div>}
            </div>
        <div>
            <label className="block text-sm">Price (₱)</label>
            <input type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} className="w-full border px-2 py-1 rounded" />
            {errors.price && <div className="text-red-600 text-sm">{errors.price}</div>}
        </div>
            <div>
                <label className="block text-sm">Quantity</label>
                <input type="number" value={form.quantity} onChange={e=>setForm({...form,quantity:e.target.value})} className="w-full border px-2 py-1 rounded" />
                {errors.quantity && <div className="text-red-600 text-sm">{errors.quantity}</div>}
            </div>
        </div>
            <div className="flex justify-end">
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Add Product</button>
        </div>
    </form>
)
