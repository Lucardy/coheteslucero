// Configuración de la API
// En desarrollo, usar el proxy de Vite para evitar problemas de CORS y cookies
const isDevelopment = import.meta.env.DEV;
const API_CONFIG = {
    // URL base de la API
    // En desarrollo, usar el proxy de Vite (/api) para que las cookies funcionen
    // En producción, usar la URL completa
    BASE_URL: isDevelopment 
        ? '/api' 
        : (import.meta.env.VITE_API_URL || 'http://localhost/coheteslucero/api'),
    
    // Endpoints de autenticación
    AUTH: {
        LOGIN: '/endpoints/auth/login.php',
        LOGOUT: '/endpoints/auth/logout.php',
        REGISTER: '/endpoints/auth/register.php',
        VALIDATE: '/endpoints/auth/validate.php',
        CHECK: '/endpoints/auth/check.php'
    },
    
    // Endpoints de productos
    PRODUCTOS: {
        LISTAR: '/endpoints/productos/read.php',
        CREAR: '/endpoints/productos/create.php',
        ACTUALIZAR: '/endpoints/productos/update.php',
        ELIMINAR: '/endpoints/productos/delete.php',
        UPLOAD_IMAGE: '/endpoints/productos/upload_image.php'
    },
    
    // Endpoints de categorías
    CATEGORIAS: {
        LISTAR: '/endpoints/categorias/read.php',
        CREAR: '/endpoints/categorias/create.php',
        ACTUALIZAR: '/endpoints/categorias/update.php',
        ELIMINAR: '/endpoints/categorias/delete.php'
    },
    
    // Endpoints de stock
    STOCK: {
        LISTAR: '/endpoints/stock/listar.php',
        ACTUALIZAR: '/endpoints/stock/actualizar.php',
        MOVIMIENTO: '/endpoints/stock/movimiento.php',
        HISTORIAL: '/endpoints/stock/historial.php'
    },
    
    // Endpoints de talles
    TALLES: {
        LISTAR: '/endpoints/talles/listar.php',
        CREAR: '/endpoints/talles/crear.php',
        ACTUALIZAR: '/endpoints/talles/actualizar.php',
        ELIMINAR: '/endpoints/talles/eliminar.php',
        TIPOS: '/endpoints/talles/tipos.php',
        PRODUCTO: '/endpoints/talles/producto.php'
    }
};

// Función para construir URLs completas
export const buildApiUrl = (endpoint) => {
    return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Función para obtener URLs específicas
export const getApiUrl = (category, endpoint) => {
    if (API_CONFIG[category] && API_CONFIG[category][endpoint]) {
        return buildApiUrl(API_CONFIG[category][endpoint]);
    }
    throw new Error(`Endpoint no encontrado: ${category}.${endpoint}`);
};

// Exportar configuración completa
export default API_CONFIG; 