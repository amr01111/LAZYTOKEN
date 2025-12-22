<?php
header('Content-Type: application/json');

// Simple local API for development. Supports action=sync and returns JSON.
$input = [];
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $input = json_decode($raw, true) ?: $_POST;
} else {
    $input = $_GET;
}

$action = $input['action'] ?? '';
if ($action === 'sync') {
    // Return deterministic sample data for the client to use
    $response = [
        'status' => 'synced',
        'balance' => isset($input['balance']) ? (int)$input['balance'] : 1000,
        'energy' => isset($input['energy']) ? (int)$input['energy'] : 1000,
        'completed_tasks' => []
    ];
    echo json_encode($response);
    exit;
}

// Generic OK response for other actions
echo json_encode(['status' => 'ok']);
