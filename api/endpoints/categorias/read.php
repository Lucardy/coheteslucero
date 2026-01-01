<?php
error_reporting(E_ALL);
ini_set('display_errors', 0); // No mostrar errores al cliente, solo log

require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../controllers/CategoriaController.php';
require_once __DIR__ . '/../../utils/Response.php';

// Verificar que sea una petición GET
if($_SERVER['REQUEST_METHOD'] !== 'GET') {
    Response::methodNotAllowed();
}

try {
    $controller = new CategoriaController();
    
    // Si hay un ID en la URL, obtener una categoría específica
    if(isset($_GET['id'])) {
        $controller->obtenerUno($_GET['id']);
    } else {
        // Si no hay ID, obtener todas las categorías
        $controller->obtenerTodos();
    }
} catch (Exception $e) {
    // Log del error
    error_log("Error en categorias/read.php: " . $e->getMessage());
    Response::serverError('Error en el servidor: ' . $e->getMessage());
}
?> 