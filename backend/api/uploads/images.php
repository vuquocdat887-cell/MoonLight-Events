<?php
require("../connect/connect.php");


$result = $conn->query("SELECT * FROM images");

$data = [];


while ($img = $result->fetch_assoc()) {
    $data[] = $img;
}

echo json_encode($data);
