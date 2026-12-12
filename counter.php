<?php
date_default_timezone_set('Asia/Karachi');
header('Content-Type: application/json');
header('Cache-Control: no-store');
$file = fopen(__DIR__ . '/counter-data.json', 'c+');
if (!$file) { http_response_code(500); exit; }
flock($file, LOCK_EX);
$data = json_decode(stream_get_contents($file), true) ?: ['date' => '', 'today' => 0, 'total' => 0];
if ($data['date'] !== date('Y-m-d')) { $data['date'] = date('Y-m-d'); $data['today'] = 0; }
if (isset($_GET['hit'])) {
    $data['today']++;
    $data['total']++;
}
rewind($file);
ftruncate($file, 0);
fwrite($file, json_encode($data));
flock($file, LOCK_UN);
fclose($file);
echo json_encode($data);
