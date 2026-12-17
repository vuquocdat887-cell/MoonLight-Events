<?php
require("./check_admin.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {
    $search = strtolower(str_replace(' ', '', $_GET["search"] ?? ""));
    $sql = "SELECT * FROM religions WHERE 1";

    $types = "";
    $value = [];

    if ($search) {
        $sql .= " AND ( REPLACE(LOWER(name), ' ', '') LIKE ?
            OR REPLACE(LOWER(description), ' ', '') LIKE ? )";
        array_push($value, "%$search%", "%$search%");
        $types .= "ss";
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

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $data = json_decode(file_get_contents("php://input"), true);

    $name = $data["name"] ?? "";
    $description = $data["description"] ?? "";

    if (!$name) {
        echo json_encode([
            "success" => false,
        ]);
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO religions(name, description) VALUES(?, ?)");
    $stmt->bind_param("ss", $name, $description);
    $success = $stmt->execute();

    if ($success) {
        $id = $conn->insert_id;
        $result = $conn->query("SELECT * FROM religions WHERE id = $id");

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
    $description = $data["description"] ?? "";

    if (!$id) {
        echo json_encode([
            "success" => false,
        ]);
        exit;
    }

    $stmt = $conn->prepare("UPDATE religions SET name = ?,description = ? WHERE id = ?");
    $stmt->bind_param("ssi", $name, $description, $id);
    echo json_encode([
        "success" => $stmt->execute()
    ]);

    exit;
}



if ($_SERVER["REQUEST_METHOD"] == "DELETE") {
    $id = $_GET["id"] ?? null;

    $stmt = $conn->prepare("DELETE FROM religions WHERE id = ?");
    $stmt->bind_param("i", $id);

    echo json_encode([
        "success" => $stmt->execute()
    ]);

    exit;
}
