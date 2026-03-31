<?php
// API credentials
$TOKEN  = '67fd1638c9f2851dadcb7af479c7a925';
$SECRET = '********************************'; // Must be 32 bytes
$SERVER_URL = 'https://igamingapis.live/api/v1';
$RETURN_URL = 'https://google.com/return';
$CALLBACK_URL = 'https://yourdomain.com/callback.php';

// Data to send
$PAYLOAD = [
    'user_id' => '23213',
    'balance' => '40',
    'game_uid' => '3978',
    'token' => $TOKEN,
    'timestamp' => round(microtime(true) * 1000),
    'return' => $RETURN_URL,
    'callback' => $CALLBACK_URL
    // Optional parameters (can be omitted - code will work without them):
    // 'currency_code' => 'BDT',  // Optional: Currency code
    // 'language' => 'bn'         // Optional: Language code
];

// Encryption function using AES-256-ECB
function ENCRYPT_PAYLOAD_ECB(array $DATA, string $KEY): string {
    $JSON = json_encode($DATA);
    $ENC  = openssl_encrypt($JSON, 'AES-256-ECB', $KEY, OPENSSL_RAW_DATA);
    return base64_encode($ENC);
}

// Encrypt payload
$ENCRYPTED = ENCRYPT_PAYLOAD_ECB($PAYLOAD, $SECRET);

// Prepare full URL with payload and token
$URL = $SERVER_URL . '?payload=' . urlencode($ENCRYPTED) . '&token=' . urlencode($TOKEN);

// Send request to API
$response = file_get_contents($URL);

// Show API response
print_r(json_decode($response, true));
?><?php
// API credentials
$TOKEN  = '67fd1638c9f2851dadcb7af479c7a925';
$SECRET = '1999348480c58112a76f33b71c4cd213'; // Must be 32 bytes
$SERVER_URL = 'https://igamingapis.live/api/v1';
$RETURN_URL = 'https://google.com/return';
$CALLBACK_URL = 'https://yourdomain.com/callback.php';

// Data to send
$PAYLOAD = [
    'user_id' => '23213',
    'balance' => '40',
    'game_uid' => '3978',
    'token' => $TOKEN,
    'timestamp' => round(microtime(true) * 1000),
    'return' => $RETURN_URL,
    'callback' => $CALLBACK_URL
    // Optional parameters (can be omitted - code will work without them):
    // 'currency_code' => 'BDT',  // Optional: Currency code
    // 'language' => 'bn'         // Optional: Language code
];

// Encryption function using AES-256-ECB
function ENCRYPT_PAYLOAD_ECB(array $DATA, string $KEY): string {
    $JSON = json_encode($DATA);
    $ENC  = openssl_encrypt($JSON, 'AES-256-ECB', $KEY, OPENSSL_RAW_DATA);
    return base64_encode($ENC);
}

// Encrypt payload
$ENCRYPTED = ENCRYPT_PAYLOAD_ECB($PAYLOAD, $SECRET);

// Prepare full URL with payload and token
$URL = $SERVER_URL . '?payload=' . urlencode($ENCRYPTED) . '&token=' . urlencode($TOKEN);

// Send request to API
$response = file_get_contents($URL);

// Show API response
print_r(json_decode($response, true));
?>