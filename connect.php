<?php
// Database connection variables
$con = mysqli_connect("localhost", "root", "", "book_db");

// Check for connection errors
if (!$con) {
  die("Connection failed: " . mysqli_connect_error());
}
?>