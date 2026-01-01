import axios from 'axios';
import API_CONFIG from '../config/api';

// Configuración de la API usando la configuración centralizada
const BASE_URL = API_CONFIG.BASE_URL;
const ENDPOINTS = {
    TALLES: {
        BASE: '/endpoints/talles',
        TIPOS: '/endpoints/talles/tipos.php',
        LISTAR: '/endpoints/talles/listar.php',
        CREAR: '/endpoints/talles/crear.php',
        ACTUALIZAR: '/endpoints/talles/actualizar.php',
        ELIMINAR: '/endpoints/talles/eliminar.php',
        PRODUCTO: '/endpoints/talles/producto.php'
    },
    STOCK: {
        BASE: '/endpoints/stock',
        LISTAR: '/endpoints/stock/listar.php',
        ACTUALIZAR: '/endpoints/stock/actualizar.php',
        MOVIMIENTO: '/endpoints/stock/movimiento.php',
        HISTORIAL: '/endpoints/stock/historial.php'
    },
    PRODUCTOS: {
        BASE: '/endpoints/productos',
        LISTAR: '/endpoints/productos/read.php',
        CREAR: '/endpoints/productos/create.php',
        ACTUALIZAR: '/endpoints/productos/update.php',
        ELIMINAR: '/endpoints/productos/delete.php',
        UPLOAD_IMAGE: '/endpoints/productos/upload_image.php'
    },
    CATEGORIAS: {
        BASE: '/endpoints/categorias',
        LISTAR: '/endpoints/categorias/read.php',
        CREAR: '/endpoints/categorias/create.php',
        ACTUALIZAR: '/endpoints/categorias/update.php',
        ELIMINAR: '/endpoints/categorias/delete.php'
    }
};

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true,
    credentials: 'include'
});

// Interceptor para respuestas unificadas { success, message, data }
api.interceptors.response.use(
    (response) => {
        const ct = response.headers['content-type'] || '';
        if (ct.includes('application/json') && response.data && typeof response.data === 'object') {
            const { success, data, message } = response.data;
            if (typeof success === 'boolean') {
                if (!success) {
                    const err = new Error(message || 'Error de API');
                    err.response = response;
                    throw err;
                }
                return { ...response, data: { success: true, data, message } };
            }
        }
        return response;
    },
    (error) => {
        const status = error.response?.status;
        const payload = error.response?.data;
        const message = payload?.message || error.message || 'Error de red';
        const err = new Error(message);
        err.status = status;
        err.payload = payload;
        return Promise.reject(err);
    }
);

// Servicios de Talles
export const tallesService = {
    listarTipos: () => api.get(ENDPOINTS.TALLES.TIPOS),
    listarTalles: () => api.get(ENDPOINTS.TALLES.LISTAR),
    listarTallesPorTipo: (tipoId) => api.get(`${ENDPOINTS.TALLES.LISTAR}?tipo_id=${tipoId}`),
    crearTipo: (datos) => api.post(ENDPOINTS.TALLES.TIPOS, datos),
    crearTalle: (datos) => api.post(ENDPOINTS.TALLES.CREAR, datos),
    actualizarTipo: (id, datos) => api.put(`${ENDPOINTS.TALLES.TIPOS}?id=${id}`, datos),
    actualizarTalle: (id, datos) => api.put(`${ENDPOINTS.TALLES.ACTUALIZAR}?id=${id}`, datos),
    eliminarTipo: (id) => api.delete(`${ENDPOINTS.TALLES.TIPOS}?id=${id}`),
    eliminarTalle: (id) => api.delete(`${ENDPOINTS.TALLES.ELIMINAR}?id=${id}`),
    obtenerTallesProducto: (productoId) => api.get(`${ENDPOINTS.TALLES.PRODUCTO}?producto_id=${productoId}`),
    asignarTalleProducto: (productoId, talleId) => 
        api.post(`${ENDPOINTS.TALLES.PRODUCTO}?producto_id=${productoId}&talle_id=${talleId}`),
    quitarTalleProducto: (productoId, talleId) => 
        api.delete(`${ENDPOINTS.TALLES.PRODUCTO}?producto_id=${productoId}&talle_id=${talleId}`)
};

// Servicios de Stock
export const stockService = {
    obtenerStockProducto: (productoId) => api.get(`${ENDPOINTS.STOCK.LISTAR}?producto_id=${productoId}`),
    actualizarStock: (productoId, talleId, cantidad) => 
        api.put(`${ENDPOINTS.STOCK.ACTUALIZAR}?producto_id=${productoId}&talle_id=${talleId}`, { cantidad }),
    registrarMovimiento: (datos) => api.post(ENDPOINTS.STOCK.MOVIMIENTO, datos),
    obtenerHistorial: (productoId = null, talleId = null) => {
        const params = new URLSearchParams();
        if (productoId) params.append('producto_id', productoId);
        if (talleId) params.append('talle_id', talleId);
        return api.get(`${ENDPOINTS.STOCK.HISTORIAL}?${params.toString()}`);
    }
};

// Servicios de Productos
export const productosService = {
    listar: () => api.get(ENDPOINTS.PRODUCTOS.LISTAR),
    obtener: (id) => api.get(`${ENDPOINTS.PRODUCTOS.LISTAR}?id=${id}`),
    crear: async (datos) => {
        try {
            const response = await api.post(ENDPOINTS.PRODUCTOS.CREAR, datos);
            return response;
        } catch (error) {
            console.error('Error en crear producto:', error);
            throw error;
        }
    },
    actualizar: async (id, datos) => {
        try {
            const datosFormateados = {
                ...datos,
                precio: parseFloat(datos.precio),
                categoria_id: parseInt(datos.categoria_id)
            };
            return await api.put(`${ENDPOINTS.PRODUCTOS.ACTUALIZAR}?id=${id}`, datosFormateados);
        } catch (error) {
            console.error('Error al actualizar producto:', error.response?.data || error.message);
            throw error;
        }
    },
    eliminar: (id) => api.delete(`${ENDPOINTS.PRODUCTOS.ELIMINAR}?id=${id}`),
    subirImagen: async (formData) => {
        try {
            const response = await api.post(ENDPOINTS.PRODUCTOS.UPLOAD_IMAGE, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            return {
                data: {
                    success: true,
                    data: {
                        imagePath: response.data.imagePath,
                        url: response.data.url
                    }
                }
            };
        } catch (error) {
            console.error('Error en subir imagen:', error);
            throw error;
        }
    }
};

// Servicios de Categorías
export const categoriasService = {
    listar: async () => {
        try {
            const response = await api.get(ENDPOINTS.CATEGORIAS.LISTAR);

            return response;
        } catch (error) {
            console.error('Error en el servicio de categorías:', error);
            throw error;
        }
    },
    crear: (datos) => api.post(ENDPOINTS.CATEGORIAS.CREAR, datos),
    actualizar: (id, datos) => api.put(`${ENDPOINTS.CATEGORIAS.ACTUALIZAR}?id=${id}`, datos),
    eliminar: async (id) => {
        try {
            const response = await api.delete(`${ENDPOINTS.CATEGORIAS.ELIMINAR}?id=${id}`);
            return response;
        } catch (error) {
            console.error('Error al eliminar categoría:', error);
            throw error;
        }
    }
};

export default api; 