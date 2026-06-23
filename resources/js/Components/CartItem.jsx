export default function CartItem({ item, onUpdateQuantity, onRemove }) {
    return (
        <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
            <div className="flex items-center space-x-4">
                <span className="text-3xl">{item.emoji}</span>
                <div>
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-500">₱{item.price.toLocaleString()}</p>
                </div>
            </div>

            <div className="flex items-center space-x-3">
                <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300"
                >
                    -
                </button>
                <span className="font-medium w-8 text-center">{item.quantity}</span>
                <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300"
                >
                    +
                </button>
                <span className="font-bold text-indigo-600 w-24 text-right">
                    ₱{(item.price * item.quantity).toLocaleString()}
                </span>
                <button
                    onClick={() => onRemove(item.id)}
                    className="text-red-500 hover:text-red-700 ml-2"
                >
                    ✕
                </button>
            </div>
        </div>
    )
}
