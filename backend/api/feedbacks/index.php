<?php
require("../connect/connect.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {
    $result = $conn->query("SELECT f.*, u.name AS user, u.avatar, fe.name, fe.description
                            FROM feedbacks f
                            JOIN users u ON u.id = f.userId
                            JOIN festivals fe ON fe.id = f.festivalId
                            LEFT JOIN (SELECT feedbacksId, COUNT(*) AS likeCount 
                            FROM feedbacksLikes
                            GROUP BY feedbacksId) 
                            likes ON likes.feedbacksId = f.id");

    $data = [];

    while ($row = $result->fetch_assoc()) {
        $row["images"] = [];
        $row["files"] = [];
        $data[] = $row;
    }

    $imgRes = $conn->query("SELECT * FROM images");

    while ($img = $imgRes->fetch_assoc()) {
        foreach ($data as $key => $item) {
            if ($item["festivalId"] == $img["festivalId"]) {
                $data[$key]["images"][] = $img["linkUrl"];
            }
        }
    }

    $fileRes = $conn->query("SELECT * FROM files");

    while ($file = $fileRes->fetch_assoc()) {
        foreach ($data as $key => $item) {
            if ($item["festivalId"] == $file["festivalId"]) {
                $data[$key]["files"][] = $file["linkUrl"];
            }
        }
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

    $stmt = $conn->prepare("INSERT INTO feedbacks (userId, festivalId, rating, content) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("iiis", $userId, $data["festivalId"], $data["rating"], $data["content"]);

    echo json_encode([
        "success" => $stmt->execute()
    ]);

    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "PUT") {
    if (!$userId) {
        echo json_encode([
            "success" => false,
        ]);
        exit;
    }
    $data = json_decode(file_get_contents("php://input"), true);

    $stmt = $conn->prepare("UPDATE feedbacks SET rating = ?, content = ? WHERE id = ? AND userId = ?");
    $stmt->bind_param(
        "isii",
        $data["rating"],
        $data["content"],
        $data["id"],
        $userId
    );

    echo json_encode([
        "success" => $stmt->execute()
    ]);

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

    $stmt = $conn->prepare("DELETE FROM feedbacks WHERE id = ? AND userId = ?");

    $stmt->bind_param("ii", $id, $userId);

    echo json_encode([
        "success" => $stmt->execute()
    ]);

    exit;
}