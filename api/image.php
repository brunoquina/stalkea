<?php

$url = $_GET['url'] ?? '';

if (!$url) {
    http_response_code(400);
    exit('No URL');
}

$ch = curl_init($url);

curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_TIMEOUT => 10,
    CURLOPT_HTTPHEADER => [
        "User-Agent: Mozilla/5.0"
    ]
]);

$image = curl_exec($ch);
$contentType = curl_getinfo($ch, CURLINFO_CONTENT_TYPE);

curl_close($ch);

if ($image) {
    header("Content-Type: " . $contentType);
    echo $image;
} else {
    http_response_code(500);
}