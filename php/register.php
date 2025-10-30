<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

// Validation
$required = ['login', 'password', 'type', 'address'];
if (empty($input['type'])) {
        http_response_code(400);
        echo json_encode(['error' => "Missing field: type22"]);
        exit;
}
if ($input['type'] === 'people') {
    $required[] = 'name';
} elseif ($input['type'] === 'organization') {
    $required[] = 'orgname';
} else {
    http_response_code(400);
    echo json_encode(['error' => "Wrong field: type11"]);
    exit;
}

foreach ($required as $field) {
    if (empty($input[$field])) {
        http_response_code(400);
        echo json_encode(['error' => "Missing field: $field"]);
        exit;
    }
}

try {
    $stmt = $pdo->prepare("INSERT INTO \"user\" (login, password, type, name, orgname, address) VALUES (?, ?, ?, ?, ?, ?)");
    
    $passwordHash = password_hash($input['password'], PASSWORD_DEFAULT);
    $stmt->execute([
        $input['login'],
        $passwordHash,
        $input['type'],
        $input['name'] ?? null,
        $input['orgname'] ?? null,
        $input['address']
    ]);

    echo json_encode(['message' => 'User registered successfully']);
} catch (PDOException $e) {
    http_response_code(400);
    echo json_encode(['error' => 'Registration failed: ' . $e->getMessage()]);
}
?>