<?php
require("../connect/connect.php");

if (
    $_SERVER["REQUEST_METHOD"] == "POST"
    && (isset($_SESSION["user"]["id"]) || $_SESSION["user"]["role"] == "super_admin")
    && isset($_FILES["avatar"])
) {

    $targetDir = "../../publics/images/";

    if (!is_dir($targetDir)) {
        mkdir($targetDir, 0777, true);
    }

    $fileName = basename($_FILES["avatar"]["name"]);
    $targetFilePath = $targetDir . $fileName;
    $imageFileType = strtolower(pathinfo($targetFilePath, PATHINFO_EXTENSION));

    $check = getimagesize($_FILES["avatar"]["tmp_name"]);

    if ($check == false) {
        echo json_encode([
            "err" => "File không phải hình ảnh"
        ]);
        exit;
    }

    if (file_exists($targetFilePath)) {
        echo json_encode([
            "err" => "File đã tồn tại"
        ]);
        exit;
    }

    if ($_FILES["avatar"]["size"] > 2 * 1024 * 1024) {
        echo json_encode([
            "err" => "File quá lớn"
        ]);
        exit;
    }

    $allowedTypes = ["jpg", "jpeg", "png", "gif", "webp"];

    if (!in_array($imageFileType, $allowedTypes)) {

        echo json_encode([
            "err" => "Sai định dạng"
        ]);

        exit;
    }


    if (move_uploaded_file($_FILES["avatar"]["tmp_name"], $targetFilePath)) {
        $linkUrl = "/moonlight/publics/images/" . $fileName;

        $stmt = $conn->prepare("UPDATE users SET avatar = ? WHERE id = ?");
        $stmt->bind_param("si", $linkUrl, $_SESSION["user"]["id"]);
        $stmt->execute();

        $_SESSION["user"]["avatar"] = $linkUrl;
    }

    echo json_encode([
        "success" => true,
        "avatar" => $linkUrl
    ]);

    exit;
} else {
    echo json_encode([
        "err" => false
    ]);
    exit;
}
