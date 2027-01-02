<?php

namespace App\Http\Controllers;

use Illuminate\View\View;

class AboutController extends Controller
{
    public function index(): View
    {
        $title = "About Laravel";
        $description = "Laravel is a PHP framework used to build modern web applications.";

        return view('about', compact('title', 'description'));
    }
}
