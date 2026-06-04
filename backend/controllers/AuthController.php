<?php

require_once __DIR__ . '/../models/user.php';
require_once __DIR__ . '/../models/session.php';

class AuthController
{
    private $user;
    private $session;

    public function __construct($db)
    {
        $this->user = new User($db);
        $this->session = new Session($db);
    }

    public function register($data)
    {
        $username = $data['username'];
        $email = $data['email'];
        $password = $data['password'];

        return $this->user->createUser($username, $email, $password);
    }

    public function login($data)
    {
        $user = $this->user->getEmail($data['email']);

        if (!$user || !password_verify($data['password'], $user['password'])) {
            return false;
        }

        $token = bin2hex(random_bytes(32));

        $this->session->createSession($user['id'], $token);

        return [
            'token' => $token,
            'user' => $user
        ];
    }
}