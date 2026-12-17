<?php
require("../connect/connect.php");
ini_set('display_errors', 1);
error_reporting(E_ALL);
require '../auth/retrieve/PHPMailer-master/src/Exception.php';
require '../auth/retrieve/PHPMailer-master/src/PHPMailer.php';
require '../auth/retrieve/PHPMailer-master/src/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $option = $_POST["option"] ?? "";
    $name    = $_POST["name"] ?? "";
    $email   = $_POST["email"] ?? "";
    $title   = $_POST["title"] ?? "";
    $message = $_POST["message"] ?? "";

    $mail = new PHPMailer(true);

    try {
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'vuquocdat887@gmail.com';
        $mail->Password   = 'vkfo qlxd nyvq snym';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        $mail->setFrom('vuquocdat887@gmail.com', 'Da4');
        $mail->addAddress($email, $name);

        $mail->isHTML(true);
        $mail->Subject = "Chúng tôi đã nhận được yêu cầu của bạn";

        $mail->Body = "
        <h3>Xin chào $name</h3>
        <p>Chúng tôi đã nhận được yêu cầu của bạn:</p>
        <p><b>Tiêu đề:</b> $title</p>
        <p><b>Vấn đề:</b> $option</p>
        <p><b>Nội dung:</b><br>$message</p>
        <br>
        <p>Chúng tôi sẽ phản hồi sớm nhất.</p>
    ";

        $mail->send();

        echo json_encode([
            "success" => true,
        ]);
    } catch (Exception $e) {
        echo json_encode([
            "err" => false,
        ]);
    }
}
