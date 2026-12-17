<?php
require("./check_admin.php");

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $data = json_decode(file_get_contents("php://input"), true);

    $categories = $data["categories"] ?? [];

    $stmt = $conn->prepare("INSERT INTO festivals (name,description,countryId,
                            religionId,startDate,endDate,history)
                            VALUES (?, ?, ?, ?, ?, ?, ?)");

    $stmt->bind_param("ssiisss", $data["name"],$data["description"], $data["countryId"],
                       $data["religionId"],$data["startDate"],$data["endDate"],$data["history"]);

    if (!$stmt->execute()) {
        echo json_encode([
            "success" => false
        ]);
        exit;
    }

    $festivalId = $conn->insert_id;

    foreach ($categories as $categoryId) {
        $stmtCategory = $conn->prepare("INSERT INTO festival_categories(festivalId,categoryId)VALUES(?, ?)");
        $stmtCategory->bind_param("ii",$festivalId,$categoryId);
        $stmtCategory->execute();
    }

    echo json_encode([
        "success" => true
    ]);

    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "PUT") {
    $data = json_decode(file_get_contents("php://input"), true);

    $stmt = $conn->prepare("UPDATE festivals SET name = ?, description = ?, 
                            countryId = ?, religionId = ?, startDate = ?, endDate = ?, history = ?
                            WHERE id = ?");

    $stmt->bind_param("ssiisssi",$data["name"],$data["description"],$data["countryId"],$data["religionId"],
                       $data["startDate"],$data["endDate"],$data["history"],$data["id"]);

    echo json_encode(["success" => $stmt->execute()]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "DELETE") {
    $id = (int)($_GET["id"] ?? 0);

    $stmt = $conn->prepare("DELETE FROM festivals WHERE id = ?");
    $stmt->bind_param("i", $id);


    echo json_encode(["success" => $stmt->execute()]);
    exit;
}
