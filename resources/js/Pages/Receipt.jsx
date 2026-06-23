import PosLayout from '../Layouts/PosLayout'
import ReceiptTemplate from '../Components/ReceiptTemplate'

export default function Receipt({ sale }) {
    const handlePrint = () => {
        window.print()
    }

    return (
        <PosLayout>
            <div className="max-w-2xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Receipt</h1>
                    <div className="space-x-3">
                        <button
                            onClick={handlePrint}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            🖨️ Print
                        </button>
                        <a
                            href="/products"
                            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                            New Sale
                        </a>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg">
                    <ReceiptTemplate sale={sale} />
                </div>
            </div>
        </PosLayout>
    )
}
