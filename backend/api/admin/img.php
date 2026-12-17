<?php
require("./check_admin.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {
    $search = strtolower(str_replace(' ', '', $_GET["search"] ?? ""));
    $sql = "SELECT * FROM images";

    $types = "";
    $value = [];

    if ($search) {
        $sql .= " WHERE (REPLACE(LOWER(linkUrl), ' ', '') LIKE ?)";
        array_push($value, "%$search%");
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

if ($_SERVER["REQUEST_METHOD"] == "DELETE") {

    $id = $_GET["id"] ?? null;

    $stmt = $conn->prepare("DELETE FROM images WHERE id = ?");
    $stmt->bind_param("i", $id);

    echo json_encode([
        "success" => $stmt->execute()
    ]);
}
