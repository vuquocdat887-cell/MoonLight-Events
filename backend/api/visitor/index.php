<?php
require("../connect/connect.php");

$result = $conn->query("SELECT COUNT(*) AS total FROM visitors");

$row = $result->fetch_assoc();

echo json_encode([
    "total" => $row["total"]
]);
