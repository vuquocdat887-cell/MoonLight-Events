<?php
require("../connect/connect.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {
    $stmt = $conn->query("SELECT * FROM users");
    $data = [];
    while ($row = $stmt->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);
    exit;
}

if (
    $_SERVER["REQUEST_METHOD"] == "PUT"
    && isset($_SESSION["user"])
    && isset($_SESSION["user"]["id"])
) {

    $data = json_decode(file_get_contents("php://input"), true);

    $id = $_SESSION["user"]["id"];
    $name = $data["name"] ?? "";
    $phone = $data["phone"] ?? "";
    $gender = (int)($data["gender"] ?? 0);

    if (!preg_match("/^0[0-9]{9}$/", $phone)) {
        echo json_encode([
            "err" =>  "Số điện thoại sai định dạng"
        ]);
        exit;
    }

    $stmt = $conn->prepare("UPDATE users SET name = ?, phone = ?, gender = ? WHERE id = ?");

    $stmt->bind_param("ssii", $name, $phone, $gender, $id);
    if ($stmt->execute()) {
        $_SESSION["user"]["name"] = $name;
        $_SESSION["user"]["phone"] = $phone;
        $_SESSION["user"]["gender"] = $gender;
        echo json_encode([
            "success" =>  true
        ]);
    }
    exit;
}
