<?php

namespace App\Http\Controllers;

use Illuminate\View\View;

class HomeController extends Controller
{
    public function index(): View
    {
        $name = "Sonam";
        $course = "Laravel Basics";
        $day = "Week 3 - Day 2";

        return view('home', compact('name', 'course', 'day'));
    }
}
