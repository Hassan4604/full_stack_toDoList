<?php

require_once __DIR__ . '/../models/db.php';
require_once __DIR__ . '/../models/session.php';
require_once __DIR__ . '/../models/task.php';

//var_dump(class_exists('Task'));
//exit;

//echo "Loaded task.php";
//exit;

class TaskController
{
    private $db;
    private $session;
    private $task;

    public function __construct($db)
    {
        $this->db = $db;
        $this->session = new Session($db);
        $this->task = new Task($db);
    }

    public function createTask($input)
    {
        if (
            !isset(
                $input['session_token'],
                $input['title'],
                $input['description'],
                $input['category'],
                $input['priority'],
                $input['due_date']
            )
        ) {
            return false;
        }

        $user = $this->session->validateSession($input['session_token']);

        if (!$user) {
            return false;
        }

        return $this->task->createTask(
            $user['id'],
            $input['title'],
            $input['description'],
            $input['category'],
            $input['priority'],
            $input['due_date'] ?? null
        );
    }

    public function getTasks($input)
    {
        if (!isset($input['session_token'])) {
            return false;
        }

        $user = $this->session->validateSession($input['session_token']);

        if (!$user) {
            return false;
        }

        return $this->task->getTasksByUserId($user['id']);
    }

    public function deleteTask($input)
    {
        if (!isset($input['session_token'], $input['task_id'])) {
            return false;
        }

        $user = $this->session->validateSession($input['session_token']);

        if (!$user) {
            return false;
        }

        return $this->task->deleteTask(
            $input['task_id'],
            $user['id']
        );
    }

    public function updateTask($input)
    {
        if (
            !isset(
                $input['session_token'],
                $input['task_id'],
                $input['title'],
                $input['description'],
                $input['category'],
                $input['priority']
            )
        ) {
            return false;
        }

        $user = $this->session->validateSession($input['session_token']);

        if (!$user) {
            return false;
        }

        return $this->task->updateTask(
            $input['task_id'],
            $user['id'],
            $input['title'],
            $input['description'],
            $input['category'],
            $input['priority']
        );
    }

    public function completeTask($input)
    {
        if (!isset($input['session_token'], $input['task_id'])) {
            return false;
        }

        $user = $this->session->validateSession($input['session_token']);

        if (!$user) {
            return false;
        }

        return $this->task->updateStatus(
            $input['task_id'],
            $user['id'],
            'completed'
        );
    }
}
