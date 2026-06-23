import { Link, usePage } from '@inertiajs/react'
import { useState } from 'react'

export default function PosLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const { url } = usePage()

    const navItems = [
        { name: 'Dashboard', href: '/', icon: '📊' },
        { name: 'Products', href: '/products', icon: '🏷️' },
        { name: 'Cart', href: '/cart', icon: '🛒' },
        { name: 'Sales History', href: '/sales', icon: '📋' },
    ]

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out
                lg:translate-x-0 lg:static lg:inset-0
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="flex items-center justify-between h-16 px-6 bg-gray-800">
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-xl font-bold">🏍️ MotoParts</span>
                    </Link>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden text-gray-400 hover:text-white"
                    >
                        ✕
                    </button>
                </div>

                <nav className="mt-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`
                                flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition-colors
                                ${url === item.href ? 'bg-gray-800 text-white border-l-4 border-indigo-500' : ''}
                            `}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <span className="mr-3">{item.icon}</span>
                            <span>{item.name}</span>
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top bar */}
                <header className="flex items-center justify-between h-16 px-6 bg-white shadow-sm">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="lg:hidden text-gray-600 hover:text-gray-900"
                    >
                        ☰
                    </button>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">Welcome, Admin</span>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
