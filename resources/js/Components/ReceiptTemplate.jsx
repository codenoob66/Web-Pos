export default function ReceiptTemplate({ sale }) {
    return (
        <div className="bg-white p-8 max-w-md mx-auto font-mono text-sm">
            <div className="text-center border-b-2 border-dashed pb-4 mb-4">
                <h1 className="text-2xl font-bold">🏍️ MotoParts POS</h1>
                <p className="text-gray-600">Motorcycle Parts & Accessories</p>
                <p className="text-gray-500 text-xs">123 Main Street, City</p>
                <p className="text-gray-500 text-xs">Tel: (123) 456-7890</p>
            </div>

            <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-600">
                    <span>Receipt #: {sale.id}</span>
                    <span>{sale.date}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                    <span>Cashier: Admin</span>
                    <span>{sale.time}</span>
                </div>
            </div>

            <div className="border-t border-b border-dashed py-4 mb-4">
                <div className="flex justify-between font-bold mb-2 text-xs">
                    <span>Item</span>
                    <span>Total</span>
                </div>
                {sale.items.map((item, index) => (
                    <div key={index} className="flex justify-between py-1">
                        <div>
                            <p>{item.name}</p>
                            <p className="text-xs text-gray-500">
                                {item.quantity} x ₱{item.price.toLocaleString()}
                            </p>
                        </div>
                        <span>₱{(item.quantity * item.price).toLocaleString()}</span>
                    </div>
                ))}
            </div>

            <div className="space-y-1 mb-6">
                <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₱{sale.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                    <span>Tax (12%):</span>
                    <span>₱{sale.tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>TOTAL:</span>
                    <span>₱{sale.total.toLocaleString()}</span>
                </div>
            </div>

            <div className="border-t border-dashed pt-4 text-center text-xs text-gray-500">
                <p>Payment Method: {sale.paymentMethod}</p>
                <p className="mt-4">Thank you for your purchase!</p>
                <p>Please come again</p>
            </div>
        </div>
    )
}
