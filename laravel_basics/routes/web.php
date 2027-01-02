<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\AboutController;

// Route 1: Home page (GET)
Route::get('/', [HomeController::class, 'index']);

// Route 2: About page (GET)
Route::get('/about', [AboutController::class, 'index']);

// Route 3: Contact page (GET)
Route::get('/contact', function () {
    return view('contact');
});

// Route 4: Contact form submission (POST)
Route::post('/contact', function (Request $request) {
    $name = $request->input('name');

    return "Thank you, " . htmlspecialchars($name) . "!";
});

// Route 5: Welcome page (GET)
Route::get('/welcome', function () {
    return view('welcome');
});
