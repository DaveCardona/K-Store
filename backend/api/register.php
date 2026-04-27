<?php
header("Content-Type: application/json");
require_once __DIR__ . "/../config/database.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["success"=>false,"message"=>"Sin datos"]);
    exit;
}

try {

    $db = new Database();
    $conn = $db->getConnection();

    $conn->beginTransaction();

    // 1. USUARIO
    $sql = "INSERT INTO usuario (
        nombres, primer_apellido, segundo_apellido,
        email, password, celular,
        numero_documento, id_tipo_documento,
        id_rol, usr_activo
    ) VALUES (
        :nombres,:ap1,:ap2,
        :email,:pass,:cel,
        :doc,:tipo,
        :rol,1
    )";

    $stmt = $conn->prepare($sql);

    $rol = ($data["rol"] === "prestador") ? 3 : 2;

    $stmt->execute([
        ":nombres"=>$data["nombres"],
        ":ap1"=>$data["apellido1"],
        ":ap2"=>$data["apellido2"],
        ":email"=>$data["email"],
        ":pass"=>$data["password"],
        ":cel"=>$data["telefono"],
        ":doc"=>$data["documento"],
        ":tipo"=>$data["tipo_doc"],
        ":rol"=>$rol
    ]);

    $id = $conn->lastInsertId();

    // 2. CLIENTE O PROFESIONAL
    if ($rol == 2) {

        $sql2 = "INSERT INTO cliente (
            id_usuario,id_departamento,id_municipio,direccion
        ) VALUES (:id,:dep,:mun,:dir)";

        $stmt2 = $conn->prepare($sql2);
        $stmt2->execute([
            ":id"=>$id,
            ":dep"=>$data["departamento"],
            ":mun"=>$data["municipio"],
            ":dir"=>$data["direccion"]
        ]);

    } else {

        $sql2 = "INSERT INTO profesional (
            id_usuario,id_departamento,id_municipio,descripcion,verificado
        ) VALUES (:id,:dep,:mun,:desc,0)";

        $stmt2 = $conn->prepare($sql2);
        $stmt2->execute([
            ":id"=>$id,
            ":dep"=>$data["departamento"],
            ":mun"=>$data["municipio"],
            ":desc"=>$data["descripcion"]
        ]);
    }

    $conn->commit();

    echo json_encode(["success"=>true]);

} catch(Exception $e) {
    $conn->rollBack();
    echo json_encode([
        "success"=>false,
        "message"=>$e->getMessage()
    ]);
}