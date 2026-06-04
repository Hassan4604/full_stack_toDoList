<?php
require_once __DIR__ . '/db.php';

class User {
    private $db;

    public function __construct($db) {
        $this->db = $db;
    }

    public function createUser($username, $email, $password) {
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        $sql = "INSERT INTO users (username, email, password) VALUES (:username, :email, :password)";
        $params = [
            ':username' => $username,
            ':email' => $email,
            ':password' => $hashedPassword
        ];
        return $this->db->query($sql, $params);
    }

    public function getEmail($email){
        $sql = 'SELECT * FROM users WHERE email = :email';
        $params = [
            ':email' => $email
        ];
        $stmt= $this->db->query($sql , $params);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function getById($id){
    $sql = "SELECT * FROM users WHERE id = :id";

    $stmt = $this->db->query($sql, [
        ':id' => $id
    ]);

    return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    
}