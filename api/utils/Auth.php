<?php
require_once __DIR__ . '/Response.php';

function session_start_secure(): void {
    static $started = false;
    if ($started) return;

    // Detectar si estamos en desarrollo o producción
    $isDevelopment = !isset($_SERVER['HTTP_HOST']) || 
                     strpos($_SERVER['HTTP_HOST'], 'localhost') !== false ||
                     strpos($_SERVER['HTTP_HOST'], '127.0.0.1') !== false;
    
    $isHttps = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on';
    
    // En desarrollo, usar SameSite=Lax (funciona con el proxy de Vite)
    // En producción, usar SameSite=Lax para mayor seguridad
    // SameSite=None solo funciona con Secure=true (HTTPS), así que no lo usamos en desarrollo HTTP
    $sameSite = 'Lax';
    
    // Secure solo debe ser true si hay HTTPS
    $secure = $isHttps;
    
    $params = [
        'lifetime' => 0,
        'path' => '/',
        'domain' => '', // Dejar vacío para que funcione en localhost
        'secure' => $secure,
        'httponly' => true,
        'samesite' => $sameSite,
    ];
    
    if (PHP_VERSION_ID >= 70300) {
        session_set_cookie_params($params);
    } else {
        // Fallback básico para versiones antiguas
        $samesiteStr = $sameSite === 'None' ? 'None' : 'Lax';
        session_set_cookie_params(0, '/; samesite=' . $samesiteStr, '', $secure, true);
    }
    
    // Configurar el nombre de la cookie de sesión para evitar conflictos
    if ($isDevelopment) {
        ini_set('session.cookie_samesite', $sameSite);
    }
    
    session_start();
    $started = true;
}

function require_auth(): array {
    session_start_secure();
    if (!isset($_SESSION['usuario'])) {
        Response::unauthorized('No autenticado');
    }
    return $_SESSION['usuario'];
}

function require_admin(): array {
    $user = require_auth();
    if (!isset($user['rol_nombre']) || $user['rol_nombre'] !== 'admin') {
        Response::forbidden('Acceso denegado: se requiere rol admin');
    }
    return $user;
}


