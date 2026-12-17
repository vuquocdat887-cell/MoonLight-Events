<?php
require("./check_admin.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {
    $search = strtolower(str_replace(' ', '', $_GET["search"] ?? ""));
    $role = $_GET["role"] ?? "";
    $status = $_GET["status"] ?? "";

    $sql = "SELECT * FROM users WHERE 1";

    $value = [];
    $types = "";

    if ($search) {
        $sql .= " AND (REPLACE(LOWER(name), ' ', '') LIKE ?
                  OR  REPLACE(LOWER(email), ' ', '') LIKE ?
                  OR  REPLACE(LOWER(phone), ' ', '') LIKE ?)";

        array_push($value, "%$search%", "%$search%", "%$search%");
        $types .= "sss";
    }

    if ($role) {
        $sql .= " AND role = ?";
        $value[] = $role;
        $types .= "s";
    }

    if ($status) {
        $sql .= " AND status = ?";
        $value[] = $status;
        $types .= "s";
    }

    $stmt = $conn->prepare($sql);

    if ($value) {
        $stmt->bind_param($types, ...$value);
    }

    $stmt->execute();
    $result = $stmt->get_result();

    $data = [];

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);

    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $data = json_decode(file_get_contents("php://input"), true);

    $name = $data["name"];
    $email = $data["email"];
    $password = password_hash($data["password"], PASSWORD_DEFAULT);
    $phone = $data["phone"] ?? "";
    $avatar = $data["avatar"] ?? "";
    $role = $data["role"] ?? "user";
    $status = $data["status"] ?? "active";

    if ($email) {
        echo json_encode([
            "err" => "Email không được để trống",
        ]);
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
            "err" => "Email không đúng định dạng",
        ]);
    }

    if (!preg_match("/^0[0-9]{9}$/", $phone)) {
        echo json_encode([
            "err" =>  "Số điện thoại sai định dạng"
        ]);
        exit;
    }

    if (strlen($password) < 6) {
        echo json_encode([
            "err" => "Mật khẩu phải có ít nhất 6 ký tự"
        ]);
        exit;
    }
    $stmt = $conn->prepare("INSERT INTO users (name, email, password, 
                            phone, avatar, role, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssss", $name, $email, $password, $phone, $avatar, $role, $status);

    echo json_encode([
        "success" => $stmt->execute(),
    ]);

    exit;
}


if ($_SERVER["REQUEST_METHOD"] == "PUT") {

    $data = json_decode(file_get_contents("php://input"), true);

    $id = $data["id"];
    $name = $data["name"];
    $email = $data["email"];
    $phone = $data["phone"];
    $avatar = $data["avatar"];
    $role = $data["role"];
    $status = $data["status"];

    if (!$email) {
        echo json_encode([
            "err" => "Email không được để trống",
        ]);
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
            "err" => "Email không đúng định dạng",
        ]);
        exit;
    }

    if (!preg_match("/^0[0-9]{9}$/", $phone)) {
        echo json_encode([
            "err" =>  "Số điện thoại sai định dạng"
        ]);
        exit;
    }

    $stmt = $conn->prepare("UPDATE users SET name = ?,email = ?,phone = ?,
                            avatar = ?,role = ?,status = ? WHERE id = ?");
    $stmt->bind_param("ssssssi", $name, $email, $phone, $avatar, $role, $status, $id);

    echo json_encode([
        "success" => $stmt->execute(),
    ]);

    exit;
}


if ($_SERVER["REQUEST_METHOD"] == "DELETE") {

    $id = $_GET["id"];

    $stmt = $conn->prepare("DELETE FROM users WHERE id = ?");
    $stmt->bind_param("i", $id);

    echo json_encode([
        "success" => $stmt->execute(),
    ]);

    exit;
}
