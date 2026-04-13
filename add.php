<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS"); 
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit;
}

include_once 'connect.php';

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->title) && !empty($data->author)){
    $title = mysqli_real_escape_string($con, $data->title);
    $author = mysqli_real_escape_string($con, $data->author);
    $description = mysqli_real_escape_string($con, $data->description);

    $sql = "INSERT INTO books (title, author, description) VALUES ('$title', '$author', '$description')";

    if(mysqli_query($con, $sql)){
        echo json_encode(["message" => "Success"]);
    } else {
        echo json_encode(["message" => "DB Error: " . mysqli_error($con)]);
    }
} else {
    echo json_encode(["message" => "Data Incomplete"]);
}
?>