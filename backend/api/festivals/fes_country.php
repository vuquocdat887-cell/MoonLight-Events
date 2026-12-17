<?php
require("../connect/connect.php");

header("Content-Type: application/json");

$result = $conn->query("SELECT c.name AS country, COUNT(*) AS tổng
                        FROM festivals f
                        JOIN countries c 
                        ON f.countryId = c.id
                        GROUP BY c.id, c.name
                        ORDER BY tổng DESC");

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
exit;
