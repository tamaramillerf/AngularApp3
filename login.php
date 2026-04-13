<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { exit; }

include_once 'connect.php';
$data = json_decode(file_get_contents("php://input"));

if(!empty($data->username)){
    $username = mysqli_real_escape_string($con, $data->username);
    $sql = "SELECT * FROM users WHERE username = '$username'";
    $res = mysqli_query($con, $sql);
    $user = mysqli_fetch_assoc($res);

    if($user && password_verify($data->password, $user['password'])){
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false]);
    }
}
?>