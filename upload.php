<?php
header("Access-Control-Allow-Origin: *");

$target_dir = "uploads/";
if (!file_exists($target_dir)) {
    mkdir($target_dir, 0777, true);
}

$target_file = $target_dir . basename($_FILES["file"]["name"]);

if (move_uploaded_file($_FILES["file"]["tmp_name"], $target_file)) {
    echo json_encode(["url" => $target_file]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Upload failed"]);
}
?>