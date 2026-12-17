<?php
require("./check_admin.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {
    $search = strtolower(str_replace(' ', '', $_GET["search"] ?? ""));
    $rating = (int)($_GET["rating"] ?? 0);

    $sql = "SELECT f.*,u.name AS user,u.avatar,fe.name
            FROM feedbacks f
            JOIN users u ON u.id = f.userId
            JOIN festivals fe ON fe.id = f.festivalId
            WHERE 1";

    $types = "";
    $value = [];

    if (!empty($search)) {
        $sql .= " AND (REPLACE(LOWER(u.name), ' ', '') LIKE ?
                 OR REPLACE(LOWER(f.content), ' ', '') LIKE ?
                 OR REPLACE(LOWER(fe.name), ' ', '') LIKE ? )";
        array_push($value, "%$search%", "%$search%", "%$search%");
        $types .= "sss";
    }

    if ($rating) {
        $sql .= " AND f.rating = ?";
        $value[] = $rating;
        $types .= "i";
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

if ($_SERVER["REQUEST_METHOD"] == "PUT") {
    $data = json_decode(file_get_contents("php://input"), true);

    $id = (int)($data["id"] ?? 0);

    $content = $data["content"] ?? "";
    $rating = (int)($data["rating"] ?? 5);

    $stmt = $conn->prepare("UPDATE feedbacks SET content = ?, rating = ? WHERE id = ?");
    $stmt->bind_param("sii", $content, $rating, $id);

    echo json_encode([
        "success" => $stmt->execute()
    ]);

    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "DELETE") {

    $id = $_GET["id"] ?? null;

    $stmt = $conn->prepare("
        DELETE FROM feedbacks WHERE id = ?
    ");

    $stmt->bind_param("i", $id);

    echo json_encode([
        "success" => $stmt->execute()
    ]);
    exit;
}
