<?php

use App\Http\Controllers\PosController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PosController::class, 'dashboard']);
Route::get('/products', [PosController::class, 'products']);
Route::get('/cart', [PosController::class, 'cart']);
Route::post('/cart/add', [PosController::class, 'addToCart']);
Route::post('/cart/update', [PosController::class, 'updateCart']);
Route::post('/cart/remove', [PosController::class, 'removeFromCart']);
Route::post('/checkout', [PosController::class, 'checkout']);
Route::get('/receipt/{id}', [PosController::class, 'receipt']);
Route::get('/sales', [PosController::class, 'sales']);
