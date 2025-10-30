<?php
header("Content-Type: application/json");

// Get database credentials from environment variables
$host = getenv('DB_HOST') ?: 'postgres';
$dbname = getenv('DB_NAME') ?: 'app_db';
$username = getenv('DB_USER') ?: 'app_user';
$password = getenv('DB_PASS') ?: 'app_password';

try {
    $pdo = new PDO("pgsql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
    exit;
}
?>