import PosLayout from '../Layouts/PosLayout'
import { Link } from '@inertiajs/react'

export default function SalesHistory({ sales }) {
    return (
        <PosLayout>
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Sales History</h1>
                    <Link
                        href="/products"
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        🛍️ New Sale
                    </Link>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Receipt #</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Time</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Items</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Payment</th>
                                    <th className="text-right py-3 px-4 font-semibold text-gray-700">Total</th>
                                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sales.map((sale) => (
                                    <tr key={sale.id} className="border-t hover:bg-gray-50">
                                        <td className="py-3 px-4 font-mono text-sm">{sale.id}</td>
                                        <td className="py-3 px-4">{sale.date}</td>
                                        <td className="py-3 px-4">{sale.time}</td>
                                        <td className="py-3 px-4">{sale.items.length} items</td>
                                        <td className="py-3 px-4">
                                            <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                                                {sale.paymentMethod}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-right font-bold">₱{sale.total.toLocaleString()}</td>
                                        <td className="py-3 px-4 text-center">
                                            <Link
                                                href={`/receipt/${sale.id}`}
                                                className="text-indigo-600 hover:text-indigo-800 text-sm"
                                            >
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {sales.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No sales recorded yet.
                    </div>
                )}
            </div>
        </PosLayout>
    )
}
