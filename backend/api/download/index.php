<?php
require("../connect/connect.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {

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
            WHERE 1";

    $values = [];
    $types = "";

    if (!empty($_GET["userId"])) {
        $sql .= " AND d.userId = ?";
        $values[] = (int)$_GET["userId"];
        $types .= "i";
    }

    if (!empty($_GET["fileId"])) {
        $sql .= " AND d.fileId = ?";
        $values[] = (int)$_GET["fileId"];
        $types .= "i";
    }

    $sql .= " GROUP BY d.id ORDER BY d.createdAt DESC";

    $stmt = $conn->prepare($sql);

    if (!empty($values)) {
        $stmt->bind_param($types, ...$values);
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
