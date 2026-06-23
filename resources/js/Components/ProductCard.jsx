export default function ProductCard({ product, onAddToCart, onEdit }) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-48 bg-gray-200 flex items-center justify-center relative">
                <span className="text-6xl">{product.emoji}</span>
                <button
                    onClick={() => onEdit(product)}
                    className="absolute top-2 right-2 bg-white text-gray-600 p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                    title="Edit product"
                >
                    ✏️
                </button>
            </div>
            <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-indigo-600">₱{product.price.toLocaleString()}</span>
                    <button
                        onClick={() => onAddToCart(product)}
                        className="bg-indigo-600 text-white px-3 py-1.5 rounded-md text-sm hover:bg-indigo-700 transition-colors"
                    >
                        Add to Cart
                    </button>
                </div>
                <p className="text-xs text-gray-400 mt-2">Stock: {product.stock}</p>
            </div>
        </div>
    )
}
