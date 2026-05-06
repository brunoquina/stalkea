<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$username = $_GET['username'] ?? '';
$username = trim(str_replace(['@', ' ', '/', ']'], '', $username));

if (!$username) {
    echo json_encode([
        "success" => false,
        "error" => "Usuário não fornecido"
    ]);
    exit;
}

$curl = curl_init();

curl_setopt_array($curl, [
    CURLOPT_URL => "https://instagram120.p.rapidapi.com/api/instagram/userInfo",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => "",
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 30,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => "POST",
    CURLOPT_POSTFIELDS => json_encode([
        "username" => $username
    ]),
    CURLOPT_HTTPHEADER => [
        "Content-Type: application/json",
        "x-rapidapi-host: instagram120.p.rapidapi.com",
        "x-rapidapi-key: c6ee5344dcmsha9362a7458166dcp151246jsn00ac17d3b0dd"
    ],
]);

$response = curl_exec($curl);
$err = curl_error($curl);
curl_close($curl);

if ($err) {
    echo json_encode([
        "success" => false,
        "error" => "Erro cURL: " . $err
    ]);
    exit;
}

$data = json_decode($response, true);

$user = $data['result'][0]['user'] ?? null;

if (!$user) {
    echo json_encode([
        "success" => false,
        "error" => "Perfil não encontrado",
        "debug" => $data
    ]);
    exit;
}

echo json_encode([
    "success" => true,
    "profile" => [
        "username" => $user["username"] ?? $username,
        "full_name" => $user["full_name"] ?? $username,
        "profile_pic_url" => $user["profile_pic_url"] ?? "",
        "stats" => [
            "followers" => $user["follower_count"] ?? 0,
            "following" => $user["following_count"] ?? 0,
            "posts" => $user["media_count"] ?? 0
        ]
    ]
]);