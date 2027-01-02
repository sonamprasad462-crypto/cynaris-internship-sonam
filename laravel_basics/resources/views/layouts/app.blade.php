<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Laravel Basics')</title>
</head>
<body>

    @include('layouts.navbar')

    <main>
        @yield('content')
    </main>

    <footer>
        <p>Laravel Basics - Week 3 Day 2</p>
    </footer>

</body>
</html>
