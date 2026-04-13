<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit;
}

include_once 'connect.php';

$sql = "SELECT * FROM books";
$result = mysqli_query($con, $sql);
$books = [];

if($result) {
    while($row = mysqli_fetch_assoc($result)) {
        $books[] = $row;
    }
    echo json_encode($books);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Database error"]);
}
?>