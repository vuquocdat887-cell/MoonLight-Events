<?php
require("../connect/connect.php");

$stmt = $conn->prepare("DELETE FROM visitors WHERE userId = ? ");

$stmt->bind_param("i", $_SESSION["user"]["id"]);
$stmt->execute();

session_destroy();

echo json_encode([
    "success" => true
]);
