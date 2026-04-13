<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { exit; }

include_once 'connect.php';
$data = json_decode(file_get_contents("php://input"));

if(!empty($data->username) && !empty($data->password)){
    $username = mysqli_real_escape_string($con, $data->username);
    $email = mysqli_real_escape_string($con, $data->email);
    $password = password_hash($data->password, PASSWORD_BCRYPT);

    $sql = "INSERT INTO users (username, password, email) VALUES ('$username', '$password', '$email')";
    echo json_encode(["success" => mysqli_query($con, $sql)]);
}
?>