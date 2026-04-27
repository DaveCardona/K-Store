<?php
header("Content-Type: application/json");
require_once __DIR__ . "/../config/database.php";

$dep = $_GET["id_departamento"] ?? null;

$db = new Database();
$conn = $db->getConnection();

$sql = "SELECT * FROM municipio WHERE id_departamento = :dep";
$stmt = $conn->prepare($sql);
$stmt->bindParam(":dep", $dep);
$stmt->execute();

echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));