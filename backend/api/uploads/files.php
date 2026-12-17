<?php
require("../connect/connect.php");

$result = $conn->query("SELECT * FROM files");

$data = [];

while ($files = $result->fetch_assoc()) {
    $data[] = $files;
}

echo json_encode($data);
