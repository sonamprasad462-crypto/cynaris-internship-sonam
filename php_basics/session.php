<?php
session_start();

if (isset($_SESSION["user_name"])) {
    echo "Welcome back, " .
        htmlspecialchars($_SESSION["user_name"], ENT_QUOTES, "UTF-8");
} else {
    echo "No user session found. Please register first.";
}
?>