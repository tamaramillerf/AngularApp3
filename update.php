<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include_once 'connect.php';

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->id)){
    $id = mysqli_real_escape_string($con, $data->id);
    $title = mysqli_real_escape_string($con, $data->title);
    $author = mysqli_real_escape_string($con, $data->author);
    $description = mysqli_real_escape_string($con, $data->description);

    $sql = "UPDATE books SET title='$title', author='$author', description='$description' WHERE id=$id";
    
    if(mysqli_query($con, $sql)){
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error", "message" => mysqli_error($con)]);
    }
}
?>