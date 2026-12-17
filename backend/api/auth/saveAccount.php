<?php
require("../connect/connect.php");

if (!isset($_SESSION["user"])) {
    echo json_encode([
        "loggedIn" => false
    ]);
    exit;
}

echo json_encode([
    "loggedIn" => true,
    "user" => $_SESSION["user"]
]);
