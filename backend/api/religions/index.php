<?php
require("../connect/connect.php");

$result = $conn->query("SELECT * FROM religions");

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
