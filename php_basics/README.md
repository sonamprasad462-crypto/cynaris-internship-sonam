cat > README.md <<'EOF'

# PHP Fundamentals - W3D1

## Project Overview

This project demonstrates basic PHP concepts, form handling, server-side validation, and session management.

## Files

- `basics.php` - Variables, data types, arrays, loops, conditionals and functions.
- `form.php` - HTML registration form using POST.
- `process.php` - Processes form data and performs server-side validation.
- `get.php` - Demonstrates GET request handling.
- `session.php` - Demonstrates PHP session handling.

## Concepts Covered

- PHP variables and data types
- Arrays and loops
- Conditional statements and functions
- GET and POST superglobals
- Session management using SESSION
- Input validation and sanitisation
- XSS prevention using htmlspecialchars()

## How to Run

1. Install PHP CLI.
2. Open the terminal in the `php_basics` folder.
3. Start the PHP development server:

   `php -S 127.0.0.1:8000`

4. Open the registration form:

   `http://127.0.0.1:8000/form.php`

5. Test GET handling:

   `http://127.0.0.1:8000/get.php?name=Monika`

EOF
