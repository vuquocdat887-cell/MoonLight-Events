<?php
require("../connect/connect.php");

$year =(int)($_GET["year"] ?? 0);

if ($year) {
    $sql = "SELECT 
                YEAR(createdAt) AS year,
                CASE MONTH(createdAt)
                    WHEN 1 THEN 'Tháng 1'
                    WHEN 2 THEN 'Tháng 2'
                    WHEN 3 THEN 'Tháng 3'
                    WHEN 4 THEN 'Tháng 4'
                    WHEN 5 THEN 'Tháng 5'
                    WHEN 6 THEN 'Tháng 6'
                    WHEN 7 THEN 'Tháng 7'
                    WHEN 8 THEN 'Tháng 8'
                    WHEN 9 THEN 'Tháng 9'
                    WHEN 10 THEN 'Tháng 10'
                    WHEN 11 THEN 'Tháng 11'
                    WHEN 12 THEN 'Tháng 12'
                END AS month,
                COUNT(*) AS tổng
            FROM users 
            WHERE YEAR(createdAt) = ?
            GROUP BY YEAR(createdAt), MONTH(createdAt)
            ORDER BY MONTH(createdAt)";
} else {
    $sql = "SELECT 
                YEAR(createdAt) AS year,
                CASE MONTH(createdAt)
                    WHEN 1 THEN 'Tháng 1'
                    WHEN 2 THEN 'Tháng 2'
                    WHEN 3 THEN 'Tháng 3'
                    WHEN 4 THEN 'Tháng 4'
                    WHEN 5 THEN 'Tháng 5'
                    WHEN 6 THEN 'Tháng 6'
                    WHEN 7 THEN 'Tháng 7'
                    WHEN 8 THEN 'Tháng 8'
                    WHEN 9 THEN 'Tháng 9'
                    WHEN 10 THEN 'Tháng 10'
                    WHEN 11 THEN 'Tháng 11'
                    WHEN 12 THEN 'Tháng 12'
                END AS month,
                COUNT(*) AS tổng
            FROM users 
            GROUP BY YEAR(createdAt), MONTH(createdAt)
            ORDER BY YEAR(createdAt), MONTH(createdAt)";
}

$stmt = $conn->prepare($sql);
if ($year){
    $stmt->bind_param("i", $year);}

$stmt->execute();
$result = $stmt->get_result();
$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
exit;
