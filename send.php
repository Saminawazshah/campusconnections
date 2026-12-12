<?php
header('Content-Type: application/json');
function fail($code) { http_response_code($code); echo json_encode(['ok' => false]); exit; }
function field($name, $max) { return substr(trim((string)($_POST[$name] ?? '')), 0, $max); }
function line($text) { return str_replace(["\r", "\n"], ' ', $text); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405);
if (field('website', 100) !== '') fail(400); // spam trap
$name = line(field('name', 150));
$email = field('email', 150);
$phone = line(field('phone', 150));
$subject = line(field('subject', 150));
$message = field('message', 3000);
if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) fail(400);

$to = 'lahore@campusconnections.co.uk';
$title = 'Website enquiry: ' . ($subject !== '' ? $subject : $name);
$body = "Name: $name\nEmail: $email\nPhone: $phone\n\n$message\n";
$headers = "From: Campus Connections Website <website@campusconnections.co.uk>\r\n"
         . "Reply-To: $email\r\n"
         . "Content-Type: text/plain; charset=UTF-8";
if (!mail($to, '=?UTF-8?B?' . base64_encode($title) . '?=', $body, $headers)) fail(500);
echo json_encode(['ok' => true]);
