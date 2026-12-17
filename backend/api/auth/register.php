<?php
require("../connect/connect.php");

$data = json_decode(file_get_contents("php://input"), true);

$name = trim($data["name"] ?? "");
$email = trim($data["email"] ?? "");
$pass = $data["password"] ?? "";

if (!$name || !$email || !$pass) {
    echo json_encode([
        "err" => "Không được để trống thông tin"
    ]);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = "Email không đúng định dạng";
    echo json_encode([
        "err" => "Sai định dạng"
    ]);
    exit;
}

if (strlen($pass) < 6) {
    echo json_encode([
        "err" => "Mật khẩu phải có ít nhất 6 ký tự"
    ]);
    exit;
}

$password = password_hash($pass, PASSWORD_BCRYPT);

$stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode([
        "err" => "Email đã tồn tại"
    ]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, 'user', 'active')");

$stmt->bind_param("sss", $name, $email, $password);
$stmt->execute();

$_SESSION["user"] = [
    "id" => $stmt->insert_id,
    "name" => $name,
    "email" => $email,
    "role" => "user"
];

echo json_encode([
    "success" => true,
    "user" => $_SESSION["user"]
]);
