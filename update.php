<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { exit; }

include_once 'connect.php';
$data = json_decode(file_get_contents("php://input"));

if(!empty($data->id)){
    $id = mysqli_real_escape_string($con, $data->id);
    $title = mysqli_real_escape_string($con, $data->title);
    $author = mysqli_real_escape_string($con, $data->author);
    $description = mysqli_real_escape_string($con, $data->description);

    $sql = "UPDATE books SET title='$title', author='$author', description='$description' WHERE id='$id'";
    
    if(mysqli_query($con, $sql)){
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "error" => mysqli_error($con)]);
    }
}
?>