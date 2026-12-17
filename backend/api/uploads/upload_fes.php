<?php
require("../connect/connect.php");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    $festivalId = $_POST["festivalId"];
   
    $fileName = basename($_FILES["file"]["name"]);
    $fileType = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

    $allowedTypes = ["jpg", "jpeg", "png", "gif", "webp", "pdf"];

    if (!in_array($fileType, $allowedTypes)) {

        echo json_encode([
            "err" => "Sai định dạng"
        ]);
        exit;
    }


    if ($_FILES["file"]["size"] > 2 * 1024 * 1024) {
        echo json_encode([
            "err" => "File quá lớn"
        ]);
        exit;
    }

    $imageTypes = ["jpg", "jpeg", "png", "gif", "webp"];

    if (in_array($fileType, $imageTypes)) {
        $targetDir = "../../publics/images/";
        $linkUrl = "/moonlight/publics/images/" . $fileName;
    } else {
        $targetDir = "../../publics/files/";
        $linkUrl = "/moonlight/publics/files/" . $fileName;
    }

    if (!is_dir($targetDir)) {
        mkdir($targetDir, 0777, true);
    }

    $targetFilePath = $targetDir . $fileName;

    if (file_exists($targetFilePath)) {
        echo json_encode([
            "err" => "File đã tồn tại"
        ]);
        exit;
    }
    
    if (move_uploaded_file($_FILES["file"]["tmp_name"], $targetFilePath)) {


        if (in_array($fileType, $imageTypes)) {

            $stmt = $conn->prepare("INSERT INTO images (festivalId, linkUrl) VALUES (?, ?)");
        } else {

            $stmt = $conn->prepare("INSERT INTO files (festivalId, linkUrl) VALUES (?, ?)");
        }
        $stmt->bind_param("is", $festivalId, $linkUrl);
        $stmt->execute();

        echo json_encode([
            "success" => true,
            "message" => "Upload thành công",
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Upload thất bại"
        ]);
    }

    exit;
}
