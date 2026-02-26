<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group.
|
*/

use App\Http\Controllers\ContactController;

// Contact form submission endpoint
Route::post('/contact', [ContactController::class, 'store']);

// Retrieve a specific contact by ID
Route::get('/contact/{id}', [ContactController::class, 'show']);
