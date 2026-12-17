<?php
require("../../connect/connect.php");

$data = json_decode(file_get_contents("php://input"), true);

$email = $data["email"] ?? "";
$password = $data["password"] ?? "";

$email = $_SESSION['check']['email'];

$hash = password_hash($password, PASSWORD_BCRYPT);

$stmt = $conn->prepare("UPDATE users SET password = ? WHERE email = ?");
$stmt->bind_param("ss", $hash, $email);

if ($stmt->execute()) {

    unset($_SESSION['check']);

    echo json_encode([
        "success" => true
    ]);
} else {

    echo json_encode([
        "success" => false
    ]);
}
