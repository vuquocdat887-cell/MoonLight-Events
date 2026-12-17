<?php
require("../connect/connect.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {

    $sql = "SELECT fe.*,
            img.linkUrl AS img,
            COUNT(d.id) AS totalDown
            FROM festivals fe
            LEFT JOIN files f 
            ON f.festivalId = fe.id
            LEFT JOIN downloads d 
            ON d.fileId = f.id
            LEFT JOIN images img
            ON img.festivalId = fe.id
            GROUP BY fe.id
            ORDER BY totalDown DESC";

    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $result = $stmt->get_result();

    $data = [];

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);

    exit;
}
