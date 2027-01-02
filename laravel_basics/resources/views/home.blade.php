@extends('layouts.app')

@section('title', 'Home Page')

@section('content')
    <h1>Welcome, {{ $name }}!</h1>
    <p>Course: {{ $course }}</p>
    <p>Today: {{ $day }}</p>
@endsection
