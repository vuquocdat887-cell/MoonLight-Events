<?php
require("./check_admin.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {

    $search = strtolower(str_replace(' ', '', $_GET["search"] ?? ""));

    $sql = "SELECT * FROM categories WHERE 1";

    $types = "";
    $value = [];

    if (!empty($search)) {

        $sql .= " AND (
            REPLACE(LOWER(name), ' ', '') LIKE ?
        )";

        array_push($value, "%$search%");

        $types .= "s";
    }

    $sql .= " ORDER BY id DESC";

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

    $name = $data["name"] ?? "";

    $stmt = $conn->prepare("INSERT INTO categories(name) VALUES(?)");

    $stmt->bind_param("s", $name);

    $success = $stmt->execute();

    if ($success) {

        $id = $conn->insert_id;

        $result = $conn->query("SELECT * FROM categories WHERE id = $id");

        echo json_encode(["success" => $result->fetch_assoc()]);
    } else {
        echo json_encode([
            "success" => false
        ]);
    }

    exit;
}



if ($_SERVER["REQUEST_METHOD"] == "PUT") {

    $data = json_decode(file_get_contents("php://input"), true);

    $id = (int)($data["id"] ?? 0);

    $name = $data["name"] ?? "";

    if (!$id) {

        echo json_encode([
            "success" => false,
        ]);

        exit;
    }

    $stmt = $conn->prepare("
        UPDATE categories
        SET name = ?
        WHERE id = ?
    ");

    $stmt->bind_param("si", $name, $id);

    echo json_encode([
        "success" => $stmt->execute()
    ]);

    exit;
}



if ($_SERVER["REQUEST_METHOD"] == "DELETE") {

    $id = $_GET["id"] ?? null;

    $stmt = $conn->prepare("
        DELETE FROM categories
        WHERE id = ?
    ");

    $stmt->bind_param("i", $id);

    echo json_encode([
        "success" => $stmt->execute()
    ]);

    exit;
}
