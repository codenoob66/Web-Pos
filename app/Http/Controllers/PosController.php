<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class PosController extends Controller
{
    private $products = [
        ['id' => 1, 'name' => 'Full Face Helmet', 'price' => 2500, 'category' => 'Helmets', 'stock' => 15, 'emoji' => '🪖'],
        ['id' => 2, 'name' => 'Half Face Helmet', 'price' => 1800, 'category' => 'Helmets', 'stock' => 20, 'emoji' => '⛑️'],
        ['id' => 3, 'name' => 'Chain Set 428H', 'price' => 850, 'category' => 'Chains', 'stock' => 30, 'emoji' => '⛓️'],
        ['id' => 4, 'name' => 'Chain Set 520H', 'price' => 1200, 'category' => 'Chains', 'stock' => 25, 'emoji' => '🔗'],
        ['id' => 5, 'name' => 'Brake Pad Front', 'price' => 350, 'category' => 'Brakes', 'stock' => 50, 'emoji' => '🛑'],
        ['id' => 6, 'name' => 'Brake Pad Rear', 'price' => 300, 'category' => 'Brakes', 'stock' => 45, 'emoji' => '🔴'],
        ['id' => 7, 'name' => 'Brake Disc Rotor', 'price' => 1500, 'category' => 'Brakes', 'stock' => 10, 'emoji' => '💿'],
        ['id' => 8, 'name' => 'Tire Front 80/90-17', 'price' => 1800, 'category' => 'Tires', 'stock' => 18, 'emoji' => '🛞'],
        ['id' => 9, 'name' => 'Tire Rear 90/80-17', 'price' => 2200, 'category' => 'Tires', 'stock' => 12, 'emoji' => '🔘'],
        ['id' => 10, 'name' => 'Engine Oil 1L', 'price' => 350, 'category' => 'Oil', 'stock' => 100, 'emoji' => '🛢️'],
        ['id' => 11, 'name' => 'Engine Oil 4L', 'price' => 1200, 'category' => 'Oil', 'stock' => 60, 'emoji' => '⛽'],
        ['id' => 12, 'name' => 'Spark Plug', 'price' => 150, 'category' => 'Accessories', 'stock' => 80, 'emoji' => '🔌'],
        ['id' => 13, 'name' => 'Side Mirror Pair', 'price' => 450, 'category' => 'Accessories', 'stock' => 35, 'emoji' => '🪞'],
        ['id' => 14, 'name' => 'LED Headlight', 'price' => 800, 'category' => 'Accessories', 'stock' => 8, 'emoji' => '💡'],
        ['id' => 15, 'name' => 'Battery 12V', 'price' => 2800, 'category' => 'Accessories', 'stock' => 5, 'emoji' => '🔋'],
        ['id' => 16, 'name' => 'Air Filter', 'price' => 250, 'category' => 'Accessories', 'stock' => 40, 'emoji' => '🌬️'],
    ];

    private $categories = ['Helmets', 'Chains', 'Brakes', 'Tires', 'Oil', 'Accessories'];

    private $mockSales = [
        [
            'id' => 'RCP-001',
            'date' => '2026-06-23',
            'time' => '10:30 AM',
            'items' => [
                ['name' => 'Full Face Helmet', 'price' => 2500, 'quantity' => 1, 'emoji' => '🪖'],
                ['name' => 'Engine Oil 1L', 'price' => 350, 'quantity' => 2, 'emoji' => '🛢️'],
            ],
            'subtotal' => 3200,
            'tax' => 384,
            'total' => 3584,
            'paymentMethod' => 'Cash',
        ],
        [
            'id' => 'RCP-002',
            'date' => '2026-06-23',
            'time' => '11:15 AM',
            'items' => [
                ['name' => 'Chain Set 428H', 'price' => 850, 'quantity' => 1, 'emoji' => '⛓️'],
                ['name' => 'Brake Pad Front', 'price' => 350, 'quantity' => 2, 'emoji' => '🛑'],
                ['name' => 'Spark Plug', 'price' => 150, 'quantity' => 3, 'emoji' => '🔌'],
            ],
            'subtotal' => 2000,
            'tax' => 240,
            'total' => 2240,
            'paymentMethod' => 'GCash',
        ],
        [
            'id' => 'RCP-003',
            'date' => '2026-06-23',
            'time' => '02:45 PM',
            'items' => [
                ['name' => 'Tire Front 80/90-17', 'price' => 1800, 'quantity' => 1, 'emoji' => '🛞'],
                ['name' => 'Tire Rear 90/80-17', 'price' => 2200, 'quantity' => 1, 'emoji' => '🔘'],
            ],
            'subtotal' => 4000,
            'tax' => 480,
            'total' => 4480,
            'paymentMethod' => 'Cash',
        ],
        [
            'id' => 'RCP-004',
            'date' => '2026-06-22',
            'time' => '09:20 AM',
            'items' => [
                ['name' => 'Battery 12V', 'price' => 2800, 'quantity' => 1, 'emoji' => '🔋'],
            ],
            'subtotal' => 2800,
            'tax' => 336,
            'total' => 3136,
            'paymentMethod' => 'Card',
        ],
        [
            'id' => 'RCP-005',
            'date' => '2026-06-22',
            'time' => '03:10 PM',
            'items' => [
                ['name' => 'LED Headlight', 'price' => 800, 'quantity' => 1, 'emoji' => '💡'],
                ['name' => 'Side Mirror Pair', 'price' => 450, 'quantity' => 1, 'emoji' => '🪞'],
                ['name' => 'Air Filter', 'price' => 250, 'quantity' => 2, 'emoji' => '🌬️'],
            ],
            'subtotal' => 1750,
            'tax' => 210,
            'total' => 1960,
            'paymentMethod' => 'GCash',
        ],
    ];

    private function getCart()
    {
        return session()->get('cart', []);
    }

    private function saveCart($cart)
    {
        session()->put('cart', $cart);
    }

    public function dashboard()
    {
        $lowStockItems = array_filter($this->products, fn($p) => $p['stock'] <= 10);
        $today = now()->format('Y-m-d');
        $todaySales = array_filter($this->mockSales, fn($s) => $s['date'] === $today);
        $todaySalesTotal = array_sum(array_map(fn($s) => $s['total'], $todaySales));

        return Inertia::render('Dashboard', [
            'stats' => [
                'todaySales' => $todaySalesTotal,
                'totalOrders' => count($todaySales),
                'totalProducts' => count($this->products),
                'lowStock' => count($lowStockItems),
                'lowStockItems' => array_values($lowStockItems),
                'recentTransactions' => array_slice($this->mockSales, 0, 5),
            ],
        ]);
    }

    public function products()
    {
        return Inertia::render('Products', [
            'products' => $this->products,
            'categories' => $this->categories,
        ]);
    }

    public function cart()
    {
        $cart = $this->getCart();
        $cartItems = [];

        foreach ($cart as $productId => $quantity) {
            $product = collect($this->products)->firstWhere('id', $productId);
            if ($product) {
                $cartItems[] = array_merge($product, ['quantity' => $quantity]);
            }
        }

        return Inertia::render('Cart', [
            'cartItems' => $cartItems,
        ]);
    }

    public function addToCart(Request $request)
    {
        $cart = $this->getCart();
        $productId = $request->product_id;

        if (isset($cart[$productId])) {
            $cart[$productId]++;
        } else {
            $cart[$productId] = 1;
        }

        $this->saveCart($cart);

        return redirect()->back()->with('success', 'Added to cart!');
    }

    public function updateCart(Request $request)
    {
        $cart = $this->getCart();
        $cart[$request->product_id] = $request->quantity;
        $this->saveCart($cart);

        return redirect()->back();
    }

    public function removeFromCart(Request $request)
    {
        $cart = $this->getCart();
        unset($cart[$request->product_id]);
        $this->saveCart($cart);

        return redirect()->back();
    }

    public function checkout()
    {
        $cart = $this->getCart();
        $cartItems = [];

        foreach ($cart as $productId => $quantity) {
            $product = collect($this->products)->firstWhere('id', $productId);
            if ($product) {
                $cartItems[] = [
                    'name' => $product['name'],
                    'price' => $product['price'],
                    'quantity' => $quantity,
                    'emoji' => $product['emoji'],
                ];
            }
        }

        $subtotal = collect($cartItems)->sum(fn($item) => $item['price'] * $item['quantity']);
        $tax = $subtotal * 0.12;

        $sale = [
            'id' => 'RCP-' . str_pad(count($this->mockSales) + 1, 3, '0', STR_PAD_LEFT),
            'date' => now()->format('Y-m-d'),
            'time' => now()->format('h:i A'),
            'items' => $cartItems,
            'subtotal' => $subtotal,
            'tax' => $tax,
            'total' => $subtotal + $tax,
            'paymentMethod' => 'Cash',
        ];

        $this->mockSales[] = $sale;
        session()->forget('cart');

        return Inertia::render('Receipt', [
            'sale' => $sale,
        ]);
    }

    public function receipt($id)
    {
        $sale = collect($this->mockSales)->firstWhere('id', $id);

        if (!$sale) {
            return redirect('/sales');
        }

        return Inertia::render('Receipt', [
            'sale' => $sale,
        ]);
    }

    public function sales()
    {
        return Inertia::render('SalesHistory', [
            'sales' => $this->mockSales,
        ]);
    }
}
