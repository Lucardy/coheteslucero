<?php
error_reporting(E_ALL);
ini_set('display_errors', 0); // No mostrar errores al cliente, solo log

require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../controllers/AuthController.php';
require_once __DIR__ . '/../../utils/Response.php';

// Verificar que sea una petición POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::methodNotAllowed('Método no permitido');
}

try {
    // Obtener y decodificar el JSON del body
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    // Validar que se haya recibido JSON válido
    if (json_last_error() !== JSON_ERROR_NONE) {
        error_log("Error decodificando JSON: " . json_last_error_msg());
        Response::error('JSON inválido', 400);
    }

    // Validar que se hayan enviado los campos requeridos
    if (!isset($data['email']) || !isset($data['password'])) {
        Response::error('Email y password son requeridos', 422);
    }

    $authController = new AuthController();
    $authController->login($data['email'], $data['password']);
} catch (Exception $e) {
    // Log del error completo
    error_log("Error en login.php: " . $e->getMessage());
    error_log("Stack trace: " . $e->getTraceAsString());
    Response::serverError('Error en el servidor: ' . $e->getMessage());
} catch (Error $e) {
    // Capturar errores fatales de PHP
    error_log("Error fatal en login.php: " . $e->getMessage());
    error_log("Stack trace: " . $e->getTraceAsString());
    Response::serverError('Error en el servidor: ' . $e->getMessage());
} 