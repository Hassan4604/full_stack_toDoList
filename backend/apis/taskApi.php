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
require_once __DIR__ . '/../controllers/TaskController.php';

try {

    $db = new DB(
        'localhost',
        'root',
        '',
        'taskmanager'
    );

    $taskController = new TaskController($db);

    $input = json_decode(file_get_contents('php://input'), true);

    if (!$input || !isset($input['action'])) {

        http_response_code(400);

        echo json_encode([
            'success' => false,
            'error' => 'Invalid request'
        ]);

        exit;
    }

    switch ($input['action']) {

        case 'create':

            $result = $taskController->createTask($input);

            if ($result) {

                http_response_code(201);

                echo json_encode([
                    'success' => true,
                    'message' => 'Task created successfully'
                ]);

            } else {

                http_response_code(400);

                echo json_encode([
                    'success' => false,
                    'error' => 'Failed to create task'
                ]);
            }

            break;

        case 'getTasks':

            $tasks = $taskController->getTasks($input);

            if ($tasks !== false) {

                http_response_code(200);

                echo json_encode([
                    'success' => true,
                    'tasks' => $tasks
                ]);

            } else {

                http_response_code(401);

                echo json_encode([
                    'success' => false,
                    'error' => 'Unauthorized'
                ]);
            }

            break;

        case 'update':

            $result = $taskController->updateTask($input);

            if ($result) {

                http_response_code(200);

                echo json_encode([
                    'success' => true,
                    'message' => 'Task updated successfully'
                ]);

            } else {

                http_response_code(400);

                echo json_encode([
                    'success' => false,
                    'error' => 'Failed to update task'
                ]);
            }

            break;

        case 'delete':

            $result = $taskController->deleteTask($input);

            if ($result) {

                http_response_code(200);

                echo json_encode([
                    'success' => true,
                    'message' => 'Task deleted successfully'
                ]);

            } else {

                http_response_code(400);

                echo json_encode([
                    'success' => false,
                    'error' => 'Failed to delete task'
                ]);
            }

            break;

        case 'complete':

            $result = $taskController->completeTask($input);

            if ($result) {

                http_response_code(200);

                echo json_encode([
                    'success' => true,
                    'message' => 'Task completed successfully'
                ]);

            } else {

                http_response_code(400);

                echo json_encode([
                    'success' => false,
                    'error' => 'Failed to complete task'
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
