<?php
require("../../connect/connect.php");

require 'PHPMailer-master/src/Exception.php';
require 'PHPMailer-master/src/PHPMailer.php';
require 'PHPMailer-master/src/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$otp = "ahihihi";

$data = json_decode(file_get_contents("php://input"), true);
$email = $data["email"] ?? "";

$stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();

$user = $stmt->get_result()->fetch_assoc();

if (!$user) {
    echo json_encode([
        "success" => false,
    ]);
    exit;
}

$_SESSION['check'] = ['otp' => $otp, 'email' => $email];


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
    $mail->addAddress($user['email'], $user['name']);

    $mail->isHTML(true);
    $mail->Subject = 'OTP Reset Password';

    $mail->Body = "
        <h3>Xin chào {$user['name']}</h3>
        <p>Xác nhận mã OTP của bạn:</p>
        <h2>$otp</h2>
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
