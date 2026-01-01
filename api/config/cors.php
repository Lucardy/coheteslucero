<?php
require_once __DIR__ . '/config.php';

class CORS {
    public static function handleCORS() {
        // Obtener el origen de la petición
        $origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
        
        // Si no hay origen en la petición, intentar obtenerlo del referer
        if (empty($origin) && isset($_SERVER['HTTP_REFERER'])) {
            $parsed = parse_url($_SERVER['HTTP_REFERER']);
            if ($parsed) {
                $scheme = isset($parsed['scheme']) ? $parsed['scheme'] : 'http';
                $host = isset($parsed['host']) ? $parsed['host'] : '';
                $port = isset($parsed['port']) ? ':' . $parsed['port'] : '';
                $origin = $scheme . '://' . $host . $port;
            }
        }
        
        // En desarrollo, permitir cualquier origen localhost o 127.0.0.1
        if (ENVIRONMENT === 'development') {
            if (strpos($origin, 'localhost') !== false || strpos($origin, '127.0.0.1') !== false) {
                header("Access-Control-Allow-Origin: " . $origin);
            } elseif (in_array($origin, ALLOWED_ORIGINS)) {
                header("Access-Control-Allow-Origin: " . $origin);
            }
        } else {
            // En producción, solo permitir orígenes en la lista
            if (in_array($origin, ALLOWED_ORIGINS)) {
                header("Access-Control-Allow-Origin: " . $origin);
            }
        }

        // Headers permitidos (siempre establecerlos, incluso si no hay origen válido)
        header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
        header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
        header("Access-Control-Allow-Credentials: true");
        header("Access-Control-Max-Age: 3600");

        // Manejar preflight requests
        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(200);
            exit();
        }
    }

    public static function setJSONHeaders() {
        header("Content-Type: application/json; charset=UTF-8");
    }

    public static function setErrorHeaders($code = 400) {
        http_response_code($code);
        self::setJSONHeaders();
    }

    public static function setSuccessHeaders($code = 200) {
        http_response_code($code);
        self::setJSONHeaders();
    }
}

// Aplicar CORS a todas las peticiones
CORS::handleCORS();
?> 