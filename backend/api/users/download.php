<?php
require("../connect/connect.php");

$data = json_decode(file_get_contents("php://input"), true);

$userId = $_SESSION["user"]["id"] ?? null;
$fileId = $data["fileId"] ?? null;

if (!$userId || !$fileId) {
    echo json_encode(["success" => false, "err" => "Missing data"]);
    exit;
}

$stmt = $conn->prepare("
    INSERT INTO downloads (userId, fileId)
    VALUES (?, ?)
");

$stmt->bind_param("ii", $userId, $fileId);

echo json_encode([
    "success" => $stmt->execute()
]);
exit;
