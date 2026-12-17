<?php
require("../connect/connect.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {

    $result = $conn->query("SELECT * FROM feedbackslikes");

    $data = [];

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);
}

$userId = $_SESSION["user"]["id"] ?? null;


if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $data = json_decode(file_get_contents("php://input"), true);

    $stmt = $conn->prepare("INSERT INTO feedbackslikes(userId, feedbacksId) VALUES (?, ?)");

    $stmt->bind_param("ii", $userId, $data["feedbackId"]);
    $stmt->execute();

    $id = $conn->insert_id;

    $stmt = $conn->prepare("SELECT createdAt FROM feedbackslikes WHERE id = ?");
    $stmt->bind_param("i", $id);

    echo json_encode([
        "success" => $stmt->execute()
    ]);
}

if ($_SERVER["REQUEST_METHOD"] == "DELETE") {

    $id = $_GET["id"];

    $stmt = $conn->prepare("DELETE FROM feedbackslikes WHERE id = ? AND userId = ?");
    $stmt->bind_param("ii", $id, $userId);

    echo json_encode(["success" => $stmt->execute()]);
}
