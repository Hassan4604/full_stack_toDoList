<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../models/db.php';
require_once __DIR__ . '/../controllers/AuthController.php';

try {

    $db = new DB(
        'localhost',
        'root',
        '',
        'taskmanager'
    );

    $authController = new AuthController($db);

    $input = json_decode(
        file_get_contents('php://input'),
        true
    );

    if (!$input || !isset($input['action'])) {
        http_response_code(400);

        echo json_encode([
            'success' => false,
            'error' => 'Invalid request'
        ]);

        exit;
    }

    switch ($input['action']) {

        case 'register':

            $result = $authController->register($input);

            if ($result) {

                http_response_code(201);

                echo json_encode([
                    'success' => true,
                    'message' => 'User registered successfully'
                ]);

            } else {

                http_response_code(400);

                echo json_encode([
                    'success' => false,
                    'error' => 'Registration failed'
                ]);
            }

            break;

        case 'login':

            $result = $authController->login($input);

            if ($result) {

                http_response_code(200);

                echo json_encode([
                    'success' => true,
                    'message' => 'Login successful',
                    'token' => $result['token'],
                    'user' => $result['user']
                ]);

            } else {

                http_response_code(401);

                echo json_encode([
                    'success' => false,
                    'error' => 'Invalid email or password'
                ]);
            }

            break;

        default:

            http_response_code(400);

            echo json_encode([
                'success' => false,
                'error' => 'Invalid action'
            ]);
    }

} catch (Exception $e) {

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}