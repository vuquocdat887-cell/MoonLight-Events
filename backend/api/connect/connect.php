<?php
session_start();

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, POST,PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Credentials: true");

$conn = new mysqli("localhost", "root", "", "moonlight_db");

if ($conn->connect_error) {
    die(json_encode(["err" => "lỗi kết nối: " . $conn->connect_error]));
}
$conn->set_charset("utf8");
