<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(int $status, array $data): never {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    header('Allow: GET, OPTIONS');
    respond(405, ['success' => false, 'error' => 'method_not_allowed']);
}

$sound = trim((string)($_GET['sound'] ?? ''));
$image = trim((string)($_GET['image'] ?? ''));

if ($sound === '' || $image === '') {
    respond(400, [
        'success' => false,
        'error' => 'missing_parameters',
        'required' => ['sound', 'image']
    ]);
}

$soundParts = parse_url($sound);
$imageParts = parse_url($image);

if (
    !$soundParts ||
    strtolower((string)($soundParts['scheme'] ?? '')) !== 'https' ||
    !in_array(strtolower((string)($soundParts['host'] ?? '')), ['myinstants.com', 'www.myinstants.com'], true) ||
    !preg_match('~^/media/sounds/[^/]+\.mp3$~i', (string)($soundParts['path'] ?? ''))
) {
    respond(400, ['success' => false, 'error' => 'invalid_sound_url']);
}

if (
    !$imageParts ||
    !in_array(strtolower((string)($imageParts['scheme'] ?? '')), ['https', 'http'], true) ||
    empty($imageParts['host']) ||
    filter_var($image, FILTER_VALIDATE_URL) === false
) {
    respond(400, ['success' => false, 'error' => 'invalid_image_url']);
}

$databaseUrl = 'https://trty1-39fcb-default-rtdb.firebaseio.com';
$pageUrl = 'https://tretiy1337.github.io/tretiy1337/Prank%20Sound/';

$alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
$id = '';
for ($i = 0; $i < 9; $i++) {
    $id .= $alphabet[random_int(0, strlen($alphabet) - 1)];
}

$record = json_encode([
    'sound' => $sound,
    'image' => $image,
    'createdAt' => (int) round(microtime(true) * 1000)
], JSON_UNESCAPED_SLASHES);

if ($record === false) {
    respond(500, ['success' => false, 'error' => 'json_encode_failed']);
}

$firebaseUrl = $databaseUrl . '/prankSound/' . rawurlencode($id) . '.json';
$context = stream_context_create([
    'http' => [
        'method' => 'PUT',
        'header' => "Content-Type: application/json\r\n",
        'content' => $record,
        'timeout' => 12,
        'ignore_errors' => true
    ]
]);

$result = @file_get_contents($firebaseUrl, false, $context);
$statusLine = $http_response_header[0] ?? '';
if ($result === false || !preg_match('~\s2\d\d\s~', $statusLine)) {
    respond(502, [
        'success' => false,
        'error' => 'firebase_write_failed',
        'message' => 'Firebase did not accept the record. Check Realtime Database rules.'
    ]);
}

$shortUrl = $pageUrl . '?id=' . rawurlencode($id);
respond(200, [
    'success' => true,
    'id' => $id,
    'url' => $shortUrl
]);
