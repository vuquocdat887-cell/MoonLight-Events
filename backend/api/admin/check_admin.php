<?php
require("../connect/connect.php");

if (!$_SESSION["user"] || $_SESSION["user"]["role"] !== "super_admin") {
    echo json_encode([
        "err" => true,
    ]);
    exit;
}
