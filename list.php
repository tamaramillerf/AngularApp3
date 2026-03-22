<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once 'connect.php';

$sql = "SELECT * FROM books";
$result = mysqli_query($con, $sql);
$books = [];

if ($result) {
    while ($row = mysqli_fetch_assoc($result)) {
        $books[] = $row;
    }
    echo json_encode($books);
} else {
    // If the table name is wrong, this will tell you
    echo json_encode(["error" => mysqli_error($con)]);
}
?>