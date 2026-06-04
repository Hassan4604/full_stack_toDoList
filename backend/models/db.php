<?php
class DB{
    private $host;
    private $userName;
    private $password;
    private $dbName;
    private $charSet;
    private $conn;

    public function __construct($host, $userName , $password,$dbName, $charSet = 'utf8mb4'){
        $this->host = $host;
        $this->userName = $userName;
        $this->password = $password;
        $this->dbName = $dbName;
        $this->charSet = $charSet;

        $this->connect();
    }

    public function connect(){
        $dsn = "mysql:host={$this->host};dbname={$this->dbName};charset={$this->charSet}";
        try {
            $this->conn = new PDO($dsn, $this->userName, $this->password);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch (PDOException $e) {
            die("Connection failed: " . $e->getMessage());
        }
    }

    public function query($sql, $params = []){
        try {
            $stmt = $this->conn->prepare($sql);
            $stmt->execute($params);
            return $stmt;
        } catch (PDOException $e) {
            die("Query failed: " . $e->getMessage());
        }
    }
}
    
