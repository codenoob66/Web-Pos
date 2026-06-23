import PosLayout from '../Layouts/PosLayout'
import { Link } from '@inertiajs/react'

export default function Dashboard({ stats }) {
    return (
        <PosLayout>
            <div className="max-w-7xl mx-auto">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <span className="text-3xl mr-4">💰</span>
                            <div>
                                <p className="text-sm text-gray-600">Today's Sales</p>
                                <p className="text-2xl font-bold text-gray-800">₱{stats.todaySales.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <span className="text-3xl mr-4">📦</span>
                            <div>
                                <p className="text-sm text-gray-600">Total Orders</p>
                                <p className="text-2xl font-bold text-gray-800">{stats.totalOrders}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <span className="text-3xl mr-4">🏷️</span>
                            <div>
                                <p className="text-sm text-gray-600">Products</p>
                                <p className="text-2xl font-bold text-gray-800">{stats.totalProducts}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <span className="text-3xl mr-4">⚠️</span>
                            <div>
                                <p className="text-sm text-gray-600">Low Stock</p>
                                <p className="text-2xl font-bold text-red-600">{stats.lowStock}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
                        <div className="space-y-3">
                            <Link
                                href="/products"
                                className="block w-full bg-indigo-600 text-white py-3 rounded-lg text-center hover:bg-indigo-700 transition-colors"
                            >
                                🛍️ New Sale
                            </Link>
                            <Link
                                href="/sales"
                                className="block w-full bg-gray-200 text-gray-800 py-3 rounded-lg text-center hover:bg-gray-300 transition-colors"
                            >
                                📋 View Sales History
                            </Link>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-lg font-semibold mb-4">Low Stock Alerts</h2>
                        <div className="space-y-3">
                            {stats.lowStockItems.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                                    <div className="flex items-center">
                                        <span className="text-2xl mr-3">{item.emoji}</span>
                                        <span className="font-medium">{item.name}</span>
                                    </div>
                                    <span className="text-red-600 font-bold">{item.stock} left</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left py-3 px-4">Receipt #</th>
                                    <th className="text-left py-3 px-4">Date</th>
                                    <th className="text-left py-3 px-4">Items</th>
                                    <th className="text-right py-3 px-4">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.recentTransactions.map((sale) => (
                                    <tr key={sale.id} className="border-b hover:bg-gray-50">
                                        <td className="py-3 px-4 font-mono">{sale.id}</td>
                                        <td className="py-3 px-4">{sale.date}</td>
                                        <td className="py-3 px-4">{sale.items.length} items</td>
                                        <td className="py-3 px-4 text-right font-bold">₱{sale.total.toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </PosLayout>
    )
}
