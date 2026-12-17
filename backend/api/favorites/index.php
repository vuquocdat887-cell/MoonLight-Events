<?php
require("../connect/connect.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {

    $result = $conn->query("SELECT * FROM favorites");

    $data = [];

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);
    exit;
}

$userId = $_SESSION["user"]["id"] ?? null;

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    if (!$userId) {
        echo json_encode([
            "success" => false,
        ]);
        exit;
    }
    $data = json_decode(file_get_contents("php://input"), true);

    $check = $conn->prepare("SELECT id FROM favorites WHERE userId = ? AND festivalId = ?");
    $check->bind_param("ii", $userId, $data["festivalId"]);
    $check->execute();

    $result = $check->get_result();

    if ($result->num_rows > 0) {

        echo json_encode([
            "success" => false,
        ]);

        exit;
    }

    $stmt = $conn->prepare("INSERT INTO favorites (userId, festivalId) VALUES (?, ?)");

    $stmt->bind_param("ii", $userId, $data["festivalId"]);

    echo json_encode(["success" => $stmt->execute()]);

    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "DELETE") {

    if (!$userId) {
        echo json_encode([
            "success" => false,
        ]);
        exit;
    }

    $id = (int)($_GET["id"] ?? 0);

    $stmt = $conn->prepare("DELETE FROM favorites WHERE id = ? AND userId = ?");

    $stmt->bind_param("ii", $id, $userId);


    echo json_encode(["success" => $stmt->execute()]);
    exit;
}
