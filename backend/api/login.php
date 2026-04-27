<?php
session_start();
header("Content-Type: application/json");

require_once __DIR__ . "/../config/database.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode([
        "success" => false,
        "message" => "No data received"
    ]);
    exit;
}

$email = $data["email"];
$password = $data["password"];
$selectedRole = $data["role"] ?? null;

try {

    $db = new Database();
    $conn = $db->getConnection();

    $sql = "SELECT * FROM usuario WHERE email = :email AND usr_activo = 1 LIMIT 1";
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(":email", $email);
    $stmt->execute();

    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo json_encode([
            "success" => false,
            "message" => "Usuario no encontrado"
        ]);
        exit;
    }

    if ($password !== $user["password"]) {
        echo json_encode([
            "success" => false,
            "message" => "Contraseña incorrecta"
        ]);
        exit;
    }

    // 🔥 REGLA DE ROLES
    // Admin puede todo
    if ($user["id_rol"] != 1) {

        if ($selectedRole && $user["id_rol"] != $selectedRole) {

            echo json_encode([
                "success" => false,
                "message" => "No tienes permisos para este tipo de usuario"
            ]);
            exit;
        }
    }

    $_SESSION["user_id"] = $user["id_usuario"];
    $_SESSION["rol"] = $user["id_rol"];
    $_SESSION["nombre"] = $user["nombres"];

    echo json_encode([
        "success" => true,
        "user" => [
            "id" => $user["id_usuario"],
            "nombres" => $user["nombres"],
            "rol" => $user["id_rol"]
        ]
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}