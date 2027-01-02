<?php
session_start();

// Check request method
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    exit("Invalid request.");
}

// Get and sanitise input
$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$age = filter_input(INPUT_POST, "age", FILTER_VALIDATE_INT);

// Server-side validation
$errors = [];

if ($name === "") {
    $errors[] = "Name is required.";
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Please enter a valid email address.";
}

if ($age === false || $age === null || $age < 1) {
    $errors[] = "Please enter a valid age.";
}

// Display errors
if (!empty($errors)) {
    echo "<h2>Validation Errors</h2>";

    foreach ($errors as $error) {
        echo "<p>" . htmlspecialchars($error, ENT_QUOTES, "UTF-8") . "</p>";
    }

    echo '<a href="form.php">Go back</a>';
    exit;
}

// Store user details in session
$_SESSION["user_name"] = $name;

echo "<h2>Registration Successful!</h2>";
echo "<p>Name: " . htmlspecialchars($name, ENT_QUOTES, "UTF-8") . "</p>";
echo "<p>Email: " . htmlspecialchars($email, ENT_QUOTES, "UTF-8") . "</p>";
echo "<p>Age: " . htmlspecialchars((string)$age, ENT_QUOTES, "UTF-8") . "</p>";

echo '<a href="session.php">View Session</a>';
?>