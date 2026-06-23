import PosLayout from '../Layouts/PosLayout'
import CartItem from '../Components/CartItem'
import { router } from '@inertiajs/react'

export default function Cart({ cartItems }) {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const tax = subtotal * 0.12
    const total = subtotal + tax

    const handleUpdateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) return
        router.post('/cart/update', { product_id: productId, quantity: newQuantity })
    }

    const handleRemove = (productId) => {
        router.post('/cart/remove', { product_id: productId })
    }

    const handleCheckout = () => {
        router.post('/checkout')
    }

    return (
        <PosLayout>
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h1>

                {cartItems.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-12 text-center">
                        <span className="text-6xl mb-4 block">🛒</span>
                        <p className="text-gray-600 mb-4">Your cart is empty</p>
                        <a
                            href="/products"
                            className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            Browse Products
                        </a>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 space-y-4">
                            {cartItems.map((item) => (
                                <CartItem
                                    key={item.id}
                                    item={item}
                                    onUpdateQuantity={handleUpdateQuantity}
                                    onRemove={handleRemove}
                                />
                            ))}
                        </div>

                        <div className="bg-white rounded-lg shadow p-6 h-fit">
                            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span>₱{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Tax (12%)</span>
                                    <span>₱{tax.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between font-bold text-lg border-t pt-3">
                                    <span>Total</span>
                                    <span>₱{total.toLocaleString()}</span>
                                </div>
                            </div>
                            <button
                                onClick={handleCheckout}
                                className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors"
                            >
                                Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </PosLayout>
    )
}
