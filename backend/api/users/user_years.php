<?php
require("../connect/connect.php");

$sql = "SELECT DISTINCT YEAR(createdAt) AS year
        FROM users
        ORDER BY year DESC";

$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row["year"];
}

echo json_encode($data);
