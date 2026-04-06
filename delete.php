<?php
header("Access-Control-Allow-Origin: *");
include_once 'connect.php';

// Retrieve the ID from the URL query string
$id = $_GET['id'];

// Check if ID is provided and execute the delete query
if(isset($id)) {
    $sql = "DELETE FROM books WHERE id = $id";
    if(mysqli_query($con, $sql)) {
        echo json_encode(["message" => "Book deleted successfully"]);
    } else {
        echo json_encode(["error" => mysqli_error($con)]);
    }
}
?>