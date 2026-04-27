<?php
session_start();

if (!isset($_SESSION["user_id"])) {
    echo json_encode([
        "logged" => false
    ]);
    exit();
}

echo json_encode([
    "logged" => true,
    "user" => $_SESSION["user_id"],
    "rol" => $_SESSION["rol"]
]);