<?php
require("../connect/connect.php");

if ($_SERVER["REQUEST_METHOD"] == "GET") {
    $id = (int)($_GET["id"] ?? 0);
    $country  = (int)($_GET["countryId"] ?? 0);
    $religion = (int)($_GET["religionId"] ?? 0);
    $month    = (int)($_GET["month"] ?? 0);
    $categories = $_GET["categories"] ?? [];
    $sort     = $_GET["sort"] ?? "all";
    $search   = str_replace(' ', '', strtolower($_GET["search"] ?? ""));

    $sql = "SELECT f.*,
            c.name AS country,c.description AS Cdescription,
            r.name AS religion,r.description AS Rdescription
            FROM festivals f
            LEFT JOIN countries c ON f.countryId = c.id
            LEFT JOIN religions r ON f.religionId = r.id
            LEFT JOIN festival_categories fc ON fc.festivalId = f.id
            WHERE 1";

    $values = [];
    $types = "";

    if ($country > 0) {
        $sql .= " AND f.countryId = ?";
        $values[] = $country;
        $types .= "i";
    }

    if ($religion > 0) {
        $sql .= " AND f.religionId = ?";
        $values[] = $religion;
        $types .= "i";
    }

    if ($month >= 1 && $month <= 12) {
        $sql .= " AND MONTH(f.startDate) = ?";
        $values[] = $month;
        $types .= "i";
    }

    if ($categories) {
        $h = "";
        foreach ($categories as $key => $value) {
            if ($key > 0) $h .= ",";
            $h .= "?";
        }
        $sql .= " AND fc.categoryId IN ($h)";
        foreach ($categories as $categoriesId) {
            $values[] = (int)$categoriesId;
            $types .= "i";
        }
    }

    if ($search) {
        $sql .= " AND REPLACE(LOWER(f.name), ' ', '') LIKE ?";
        $values[] = "%$search%";
        $types .= "s";
    }

    if ($sort === "new") {
        $sql .= " AND f.startDate > ? ";
        $values[] = date("Y-m-d");
        $types .= "s";
    } elseif ($sort === "old") {
        $sql .= " AND f.startDate < ? ";
        $values[] = date("Y-m-d");
        $types .= "s";
    } elseif ($sort === "now") {
        $sql .= " AND f.startDate = ? ";
        $values[] = date("Y-m-d");
        $types .= "s";
    }

    if ($id) {
        $sql .= " AND f.id = ? ";
        $values[] = $id;
        $types .= "i";
    } else {
        $sql .= " GROUP BY f.id";
    }

    $stmt = $conn->prepare($sql);

    if ($values) {
        $stmt->bind_param($types, ...$values);
    }

    $stmt->execute();
    $result = $stmt->get_result();

    $festivals = [];

    while ($row = $result->fetch_assoc()) {
        $row["images"] = [];
        $row["files"] = [];
        $row["category"] = [];
        $festivals[$row["id"]] = $row;
    }

    $imgRes = $conn->query("SELECT festivalId, linkUrl FROM images");

    while ($img = $imgRes->fetch_assoc()) {
        $id = $img["festivalId"];

        if (isset($festivals[$id])) {
            $festivals[$id]["images"][] = $img["linkUrl"];
        }
    }

    $fileRes = $conn->query("SELECT id, festivalId, linkUrl FROM files");

    while ($file = $fileRes->fetch_assoc()) {
        $id = $file["festivalId"];

        if (isset($festivals[$id])) {
            $festivals[$id]["files"][] = [
                "id" => $file["id"],
                "linkUrl" => $file["linkUrl"]
            ];
        }
    }

    $fes_categories = $conn->query("SELECT fc.festivalId, c.name 
                                    FROM festival_categories fc
                                    JOIN categories c ON fc.categoryId=c.id");

    while ($category = $fes_categories->fetch_assoc()) {
        $id = $category["festivalId"];

        if (isset($festivals[$id])) {
            $festivals[$id]["category"][] = $category["name"];
        }
    }

    echo json_encode(array_values($festivals));
    exit;
}

