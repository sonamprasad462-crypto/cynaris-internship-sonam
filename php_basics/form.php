<?php
session_start();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>PHP User Registration</title>
</head>
<body>

    <h2>User Registration Form</h2>

    <form action="process.php" method="POST">

        <label>Name:</label><br>
        <input type="text" name="name" required>
        <br><br>

        <label>Email:</label><br>
        <input type="email" name="email" required>
        <br><br>

        <label>Age:</label><br>
        <input type="number" name="age" min="1" required>
        <br><br>

        <button type="submit">Submit</button>

    </form>

</body>
</html>