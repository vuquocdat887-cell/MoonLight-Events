<?php
require("../connect/connect.php");

$data = json_decode(file_get_contents("php://input"), true);

$email = $data["email"] ?? "";
$password = $data["password"] ?? "";

$stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();

$result = $stmt->get_result();
$user = $result->fetch_assoc();

if (!$user) {
    echo json_encode([
        "success" => false,
        "err" => "không tháy tài khoản",
    ]);
    exit;
} elseif ($user["status"] == "block") {
    echo json_encode([
        "success" => false,
        "err" => "tài khoản đã bị khóa",
    ]);
    exit;
}

if (password_verify($password, $user["password"])) {
    $_SESSION["user"] = [
        "id" => $user["id"],
        "name" => $user["name"],
        "email" => $user["email"],
        "role" => $user["role"],
        "avatar" => $user["avatar"],
        "phone" => $user["phone"],
        "gender"=> $user["gender"]
    ];

    $insert = $conn->prepare("INSERT INTO visitors (userId) VALUES (?)");
    $insert->bind_param("i", $user["id"]);
    $insert->execute();

    echo json_encode([
        "success" => true,
        "user" => $_SESSION["user"]
    ]);
} else {
    echo json_encode([
        "success" => false,
        "err" => "sai mật khẩu"
    ]);
}
