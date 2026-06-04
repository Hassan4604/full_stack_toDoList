<?php

require_once __DIR__ . '/db.php';

class Task
{
    private $db;

    public function __construct($db)
    {
        $this->db = $db;
    }

    public function createTask(
        $userId,
        $title,
        $description,
        $category,
        $priority,
        $dueDate
    ) {
        $sql = "INSERT INTO tasks
                (
                    user_id,
                    title,
                    description,
                    category,
                    priority,
                    due_date
                )
                VALUES
                (
                    :user_id,
                    :title,
                    :description,
                    :category,
                    :priority,
                    :due_date
                )";

        $params = [
            ':user_id' => $userId,
            ':title' => $title,
            ':description' => $description,
            ':category' => $category,
            ':priority' => $priority,
            ':due_date' => $dueDate
        ];

        return $this->db->query($sql, $params);
    }

    public function getTasksByUserId($userId)
    {
        $sql = "SELECT *
                FROM tasks
                WHERE user_id = :user_id
                ORDER BY created_at DESC";

        $params = [
            ':user_id' => $userId
        ];

        $stmt = $this->db->query($sql, $params);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getTaskById($taskId)
    {
        $sql = "SELECT *
                FROM tasks
                WHERE id = :id";

        $params = [
            ':id' => $taskId
        ];

        $stmt = $this->db->query($sql, $params);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function updateTask(
        $taskId,
        $userId,
        $title,
        $description,
        $category,
        $priority
    ) {
        $sql = "UPDATE tasks
                SET
                    title = :title,
                    description = :description,
                    category = :category,
                    priority = :priority
                WHERE
                    id = :id
                AND
                    user_id = :user_id";

        $params = [
            ':id' => $taskId,
            ':user_id' => $userId,
            ':title' => $title,
            ':description' => $description,
            ':category' => $category,
            ':priority' => $priority
        ];

        return $this->db->query($sql, $params);
    }

    public function updateStatus(
        $taskId,
        $userId,
        $status
    ) {
        $sql = "UPDATE tasks
                SET status = :status
                WHERE id = :id
                AND user_id = :user_id";

        $params = [
            ':id' => $taskId,
            ':user_id' => $userId,
            ':status' => $status
        ];

        return $this->db->query($sql, $params);
    }

    public function deleteTask($taskId, $userId)
    {
        $sql = "DELETE FROM tasks
                WHERE id = :id
                AND user_id = :user_id";

        $params = [
            ':id' => $taskId,
            ':user_id' => $userId
        ];

        return $this->db->query($sql, $params);
    }
}