<?php
require_once 'db.php';
require_once 'user.php';
class Session {
    private $db;
    private $user;

    public function __construct($db){
        $this->db = $db;
        $this->user = new User($db);
    }

    public function startSession($userId , $token){
        $sql = "INSERT INTO sessions (user_id, session_token, expires_at) VALUES (:user_id, :session_token, DATE_ADD(NOW(), INTERVAL 1 DAY))";
        $params = [
            ':user_id' => $userId,
            ':session_token' => $token
        ];
        return $this->db->query($sql, $params);
    }

    public function validateSession($token){
        $sql = "SELECT * FROM sessions WHERE session_token = :session_token AND expires_at > NOW()";
        $param = [
            ':session_token' => $token
        ];

        $stmt = $this->db->query($sql, $param);
        $session = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($session) {
            $userId = $session['user_id'];
            $user = $this->user->getEmail($userId);
            return $user;
        } else {
            return false;
        }
    }

    public function endSession($token){
        $sql = "DELETE FROM sessions WHERE session_token = :session_token";
        $param = [
            ':session_token' => $token
        ];
        return $this->db->query($sql, $param);
    }

}