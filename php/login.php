<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

if (empty($input['login']) || empty($input['password'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing login or password']);
    exit;
}

try {
    $stmt = $pdo->prepare("SELECT * FROM \"user\" WHERE login = ?");
    $stmt->execute([$input['login']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($input['password'], $user['password'])) {
        echo json_encode(['message' => 'Login successful']);
    } else {
        http_response_code(401);
        echo json_encode(['error' => 'Invalid credentials']);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Login failed1' . $e->getMessage()]);
}
?>