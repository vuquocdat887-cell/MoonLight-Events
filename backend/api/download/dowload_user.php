<?php
require("../connect/connect.php");

$userId = $_SESSION["user"]["id"] ?? null;

if ($_SERVER["REQUEST_METHOD"] == "GET") {

    if (!$userId) {
        echo json_encode([
            "success" => false,
        ]);
        exit;
    }

    $sql = "SELECT d.*,u.name AS user,u.avatar,
            f.linkUrl AS file,fe.id AS festivalId,
            fe.name AS festival,
            fe.description AS description,
            img.linkUrl AS img
            FROM downloads d
            JOIN users u ON u.id = d.userId
            JOIN files f ON f.id = d.fileId
            JOIN festivals fe ON fe.id = f.festivalId
            LEFT JOIN images img ON img.festivalId = fe.id
            WHERE d.userId = ?";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $userId);

    $stmt->execute();
    $result = $stmt->get_result();

    $data = [];

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);
    exit;
}
