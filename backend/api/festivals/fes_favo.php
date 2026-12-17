<?php
require("../connect/connect.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {

    $result = $conn->query("SELECT f.id,f.name,f.startDate,f.endDate,f.description,f.history,
                            COUNT(fa.id) AS Likes,
                            c.name AS country,c.description AS Cdescription,
                            r.name AS religion,r.description AS Rdescription
                            FROM festivals f
                            LEFT JOIN favorites fa ON fa.festivalId = f.id
                            LEFT JOIN countries c ON f.countryId = c.id
                            LEFT JOIN religions r ON f.religionId = r.id
                            GROUP BY f.id, f.name
                            ORDER BY Likes DESC;");

    $festivals = [];

    while ($row = $result->fetch_assoc()) {
        $row["images"] = [];
        $row["files"] = [];
        $festivals[$row["id"]] = $row;
    }

    $imgRes = $conn->query("SELECT festivalId, linkUrl FROM images");

    while ($img = $imgRes->fetch_assoc()) {
        $id = $img["festivalId"];

        if ($festivals[$id]) {
            $festivals[$id]["images"][] = $img["linkUrl"];
        }
    }

    $fileRes = $conn->query("SELECT festivalId, linkUrl FROM files");

    while ($file = $fileRes->fetch_assoc()) {
        $id = $file["festivalId"];

        if ($festivals[$id]) {
            $festivals[$id]["files"][] = $file["linkUrl"];
        }
    }

    echo json_encode(array_values($festivals));
    exit;
}
