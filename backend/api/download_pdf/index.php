<?php
$name = isset($_GET['name']) ? basename(trim(pathinfo($_GET['name'], PATHINFO_FILENAME))) : '';

if ($name) {

    $name = preg_replace('/[^a-zA-Z0-9_-]/', '', $name);

    $file = "../../publics/files/$name.pdf";
  
    if (!file_exists($file)) {
        die("File không tồn tại");
    }

    $filename = basename($name) . ".pdf";

    header("Content-Type: application/pdf");
    header("Content-Disposition: attachment; filename=\"$filename\"");

    readfile($file);

    exit;
}
