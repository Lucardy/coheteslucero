<?php
// Configuración del entorno
// Si no hay variable de entorno, detectar automáticamente por el dominio
$auto_env = (isset($_SERVER['HTTP_HOST']) && 
            ($_SERVER['HTTP_HOST'] === 'fuegosartificialessaturno.com' || 
             $_SERVER['HTTP_HOST'] === 'www.fuegosartificialessaturno.com'))
            ? 'production' 
            : 'development';
define('ENVIRONMENT', getenv('APP_ENV') ?: $auto_env); // 'development' o 'production'

// Configuración de URLs usando variables de entorno
$config = [
    'development' => [
        'base_url' => getenv('BASE_URL') ?: 'http://localhost/coheteslucero',
        'api_url' => getenv('API_URL') ?: 'http://localhost/coheteslucero/api'
    ],
    'production' => [
        'base_url' => getenv('BASE_URL') ?: 'https://fuegosartificialessaturno.com',
        'api_url' => getenv('API_URL') ?: 'https://fuegosartificialessaturno.com/api'
    ]
];

// Configuración de la base de datos
$db_config = [
    'development' => [
        'host' => getenv('DB_HOST') ?: 'localhost',
        'db_name' => getenv('DB_NAME') ?: 'coheteslucero',
        'username' => getenv('DB_USERNAME') ?: 'root',
        'password' => getenv('DB_PASSWORD') ?: ''
    ],
    'production' => [
        'host' => getenv('DB_HOST') ?: 'localhost',
        'db_name' => getenv('DB_NAME') ?: 'u239851822_coheteslucero',
        'username' => getenv('DB_USERNAME') ?: 'u239851822_lucardy14',
        'password' => getenv('DB_PASSWORD') ?: '6S!2+5#d^Jk'
    ]
];

// Constantes globales
define('BASE_URL', $config[ENVIRONMENT]['base_url']);
define('API_URL', $config[ENVIRONMENT]['api_url']);

// Configuración de CORS usando variables de entorno
$allowed_origins = getenv('ALLOWED_ORIGINS') 
    ? explode(',', getenv('ALLOWED_ORIGINS'))
    : [
        'http://localhost:5173', // Para desarrollo con Vite
        'http://localhost/coheteslucero',
        'https://fuegosartificialessaturno.com',
        'http://fuegosartificialessaturno.com'
    ];

define('ALLOWED_ORIGINS', $allowed_origins);

// Configuración de rutas de archivos
define('ROOT_PATH', dirname(__DIR__));
define('UPLOADS_PATH', ROOT_PATH . '/uploads');
define('IMAGES_PATH', UPLOADS_PATH . '/images');

// Crear directorios si no existen
if (!file_exists(UPLOADS_PATH)) {
    mkdir(UPLOADS_PATH, 0777, true);
}
if (!file_exists(IMAGES_PATH)) {
    mkdir(IMAGES_PATH, 0777, true);
}
?> 