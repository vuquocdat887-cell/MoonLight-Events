<?php
require("../../connect/connect.php");

$data = json_decode(file_get_contents("php://input"), true);

$otp = $data["otp"] ?? "";

if ($otp == $_SESSION['check']['otp']) {

    echo json_encode([
        "success" => true,
    ]);
} else {

    echo json_encode([
        "success" => false,
    ]);
}
