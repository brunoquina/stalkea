<?php

if (!isset($_GET['url'])) exit;

$url = $_GET['url'];

$ch = curl_init($url);

curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_SSL_VERIFYPEER => false,
    CURLOPT_SSL_VERIFYHOST => false,
    CURLOPT_USERAGENT => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36',
    CURLOPT_HTTPHEADER => [
        'Accept: image/webp,image/apng,image/*,*/*;q=0.8',
        'Referer: https://www.instagram.com/'
    ]
]);

$data = curl_exec($ch);

if (!$data) {
    http_response_code(500);
    exit;
}

$contentType = curl_getinfo($ch, CURLINFO_CONTENT_TYPE);

header("Content-Type: $contentType");
echo $data;