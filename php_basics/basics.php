<?php
// 1. Variables and Data Types
$name = "Monika";
$age = 25;
$salary = 35000.50;
$isEmployee = true;

echo "<h2>PHP Variables and Data Types</h2>";
echo "Name: $name <br>";
echo "Age: $age <br>";
echo "Salary: $salary <br>";
echo "Employee: " . ($isEmployee ? "Yes" : "No") . "<br>";

// 2. Arrays
$skills = ["PHP", "JavaScript", "HTML", "CSS"];

echo "<h2>My Skills</h2>";
foreach ($skills as $skill) {
    echo htmlspecialchars($skill) . "<br>";
}

// 3. Conditional Statements
echo "<h2>Age Category</h2>";

if ($age >= 18) {
    echo "You are an adult.";
} else {
    echo "You are a minor.";
}

// 4. Loops
echo "<h2>Numbers from 1 to 5</h2>";

for ($i = 1; $i <= 5; $i++) {
    echo $i . "<br>";
}

// 5. Functions
function greetUser($name) {
    return "Welcome, " . htmlspecialchars($name) . "!";
}

echo "<h2>Function Example</h2>";
echo greetUser($name);
?>