<?php
// Archivo de prueba para diagnosticar problemas de conexión
error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: application/json');

require_once __DIR__ . '/config/config.php';

$result = [
    'environment' => ENVIRONMENT,
    'config_loaded' => true,
    'database' => [],
    'errors' => []
];

try {
    // Probar conexión a la base de datos
    require_once __DIR__ . '/config/database.php';
    $database = new Database();
    $conn = $database->getConnection();
    
    if ($conn) {
        $result['database']['connected'] = true;
        $result['database']['message'] = 'Conexión exitosa';
        
        // Probar una consulta simple
        $stmt = $conn->query("SELECT 1 as test");
        $test = $stmt->fetch(PDO::FETCH_ASSOC);
        $result['database']['query_test'] = $test ? 'OK' : 'FAIL';
    } else {
        $result['database']['connected'] = false;
        $result['database']['message'] = 'No se pudo conectar';
    }
} catch (Exception $e) {
    $result['database']['connected'] = false;
    $result['database']['error'] = $e->getMessage();
    $result['errors'][] = $e->getMessage();
}

// Mostrar configuración (sin passwords)
$result['config'] = [
    'base_url' => BASE_URL,
    'api_url' => API_URL,
    'db_host' => $db_config[ENVIRONMENT]['host'],
    'db_name' => $db_config[ENVIRONMENT]['db_name'],
    'db_username' => $db_config[ENVIRONMENT]['username'],
    'db_password_set' => !empty($db_config[ENVIRONMENT]['password'])
];

echo json_encode($result, JSON_PRETTY_PRINT);
?>

