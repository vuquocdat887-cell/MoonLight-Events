<?php
require("./check_admin.php");

if ($_SERVER["REQUEST_METHOD"] === "GET") {
    $search = strtolower(str_replace(' ', '', $_GET["search"] ?? ""));
    $id = (int)($_GET["id"] ?? null);

    $sql = "SELECT * FROM faq WHERE 1";

    $types = "";
    $values = [];

    if ($id) {
        $sql .= " AND id = ?";
        $types .= "i";
        $values[] = $id;
    }

    if ($search) {
        $sql .= " AND (
            REPLACE(LOWER(question), ' ', '') LIKE ?
            OR REPLACE(LOWER(answer), ' ', '') LIKE ?
        )";

        $types .= "ss";
        $values[] = "%$search%";
        $values[] = "%$search%";
    }

    $stmt = $conn->prepare($sql);

    if ($values) {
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

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);

    $question = $data["question"];
    $answer = $data["answer"];

    $stmt = $conn->prepare("INSERT INTO faq (question, answer) VALUES (?, ?)");
    $stmt->bind_param("ss", $question, $answer);

    echo json_encode(["success" => $stmt->execute()]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "PUT") {
    $data = json_decode(file_get_contents("php://input"), true);

    $id = $data["id"];
    $question = $data["question"];
    $answer = $data["answer"];

    $stmt = $conn->prepare("UPDATE faq SET question=?, answer=? WHERE id=?");
    $stmt->bind_param("ssi", $question, $answer, $id);

    echo json_encode(["success" => $stmt->execute()]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "DELETE") {

    $id = (int)($_GET["id"] ?? 0);

    $stmt = $conn->prepare("DELETE FROM faq WHERE id=?");
    $stmt->bind_param("i", $id);

    echo json_encode(["success" => $stmt->execute()]);
    exit;
}
