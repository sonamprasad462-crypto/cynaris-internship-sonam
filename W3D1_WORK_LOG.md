# W3D1 - PHP Fundamentals Work Log

## 1. Learning Objectives
Learn PHP fundamentals, server-side form handling, validation, superglobals and basic security practices.

## 2. Practical Tasks Completed

Created the `php_basics/` folder with the following files:

- `basics.php` - Variables, data types, arrays, loops, conditionals and functions.
- `form.php` - User registration form using POST.
- `process.php` - Form processing and server-side validation.
- `get.php` - GET request handling.
- `session.php` - Session management.
- `README.md` - Project documentation.

## 3. Testing Performed

- Executed `basics.php` successfully using PHP CLI.
- Opened the registration form using the PHP development server.
- Submitted valid registration details successfully.
- Verified session handling through the View Session link.
- Tested GET request using `get.php?name=Monika`.
- Tested invalid email submission using curl.
- Confirmed that server-side validation displayed the expected error.

## 4. PHP Security Research - CIA

Research question:
"What PHP security vulnerabilities should every beginner developer know and prevent?"

### Key Findings

The CIA research identified these 12 PHP security vulnerabilities:

1. SQL Injection - Use PDO or MySQLi prepared statements.
2. Cross-Site Scripting (XSS) - Escape output using htmlspecialchars().
3. Cross-Site Request Forgery (CSRF) - Use and verify CSRF tokens.
4. Remote/Local File Inclusion - Use a whitelist of allowed files.
5. Command Injection - Avoid shell commands or safely escape arguments.
6. Insecure Session Management - Use secure cookie settings and regenerate session IDs after login.
7. Weak Password Storage - Use password_hash() and password_verify().
8. Insecure Deserialization - Avoid unserializing untrusted data; prefer JSON.
9. Open Redirects - Validate redirect destinations.
10. Information Leakage - Disable display_errors in production and log errors securely.
11. File Upload Abuse - Validate file types and store uploads safely.
12. Missing Security Headers - Configure appropriate security headers.

### Additional Research Insights

- Never trust user input.
- Validate data on the server side.
- Escape output before displaying user-provided content.
- Use prepared statements for database queries.
- Protect sensitive information and session data.
- Apply secure configuration and error logging practices.

### Security Practices Demonstrated in This Project

- trim() for removing unnecessary whitespace.
- filter_var() for email validation.
- htmlspecialchars() for safe output escaping.
- Server-side validation of form inputs.
- Session handling using $_SESSION.

Note: Other protections from the research are documented learning points and are not claimed as implemented in this project.

## 5. CIA Career Tab

Status: Pending - PHP Fundamentals career skill search and exploration to be completed.

## 6. Git Tasks

- Branch: feature/week-3-day-1
- Commit message required: feat: php-fundamentals week-3-day-1 complete
- GitHub push: Pending.

## 7. Conclusion

Completed the PHP fundamentals practical exercises and tested form handling, GET, POST, sessions and basic XSS prevention. Researched common PHP security vulnerabilities and documented recommended prevention practices.
