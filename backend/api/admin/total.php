<?php
require("./check_admin.php");

$users = $conn->query("SELECT COUNT(*) AS total FROM users")->fetch_assoc();
$festivals = $conn->query("SELECT COUNT(*) AS total FROM festivals")->fetch_assoc();
$favorites = $conn->query("SELECT COUNT(*) AS total FROM favorites")->fetch_assoc();
$feedbacks = $conn->query("SELECT COUNT(*) AS total FROM feedbacks")->fetch_assoc();

echo json_encode([
    [$users["total"], "users"],
    [$festivals["total"], "festivals"],
    [$favorites["total"], "favorites"],
    [$feedbacks["total"], "feedbacks"]
]);

exit;