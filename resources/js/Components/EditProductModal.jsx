import { useState, useEffect } from 'react'
import Modal from './Modal'

const EMOJI_OPTIONS = ['🪖', '⛑️', '⛓️', '🔗', '🛑', '🔴', '💿', '🛞', '🔘', '🛢️', '⛽', '🔌', '🪞', '💡', '🔋', '🌬️', '🏍️', '🔧', '⚙️', '📦']

export default function EditProductModal({ product, isOpen, onClose, onSave }) {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        stock: '',
        emoji: '',
    })

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name,
                price: product.price.toString(),
                stock: product.stock.toString(),
                emoji: product.emoji,
            })
        }
    }, [product])

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave({
            ...product,
            name: formData.name,
            price: parseInt(formData.price) || 0,
            stock: parseInt(formData.stock) || 0,
            emoji: formData.emoji,
        })
        onClose()
    }

    if (!product) return null

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Edit Product">
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Emoji Preview */}
                <div className="text-center">
                    <span className="text-6xl">{formData.emoji}</span>
                </div>

                {/* Emoji Selection */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Product Icon
                    </label>
                    <div className="grid grid-cols-10 gap-2">
                        {EMOJI_OPTIONS.map((emoji) => (
                            <button
                                key={emoji}
                                type="button"
                                onClick={() => handleChange('emoji', emoji)}
                                className={`text-2xl p-1 rounded-lg transition-colors ${
                                    formData.emoji === emoji
                                        ? 'bg-indigo-100 border-2 border-indigo-500'
                                        : 'hover:bg-gray-100 border-2 border-transparent'
                                }`}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Product Name
                    </label>
                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                    />
                </div>

                {/* Price */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Price (₱)
                    </label>
                    <input
                        type="number"
                        value={formData.price}
                        onChange={(e) => handleChange('price', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        min="0"
                        required
                    />
                </div>

                {/* Stock */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Stock Quantity
                    </label>
                    <input
                        type="number"
                        value={formData.stock}
                        onChange={(e) => handleChange('stock', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        min="0"
                        required
                    />
                </div>

                {/* Actions */}
                <div className="flex justify-end space-x-3 pt-4 border-t">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        Save Changes
                    </button>
                </div>
            </form>
        </Modal>
    )
}
