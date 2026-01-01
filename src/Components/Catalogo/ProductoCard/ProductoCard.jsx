import React, { memo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCarrito } from '../../../context/CarritoContext';
import { useCategorias } from '../../../context/CategoriasContext';
import { useToast } from '../../../context/ToastContext';
import ProductoModal from '../ProductoModal/ProductoModal';
import {
    PRODUCTO_ID,
    PRODUCTO_NOMBRE,
    PRODUCTO_PRECIO,
    PRODUCTO_PRECIO_OFERTA,
    PRODUCTO_PRECIO_TRANSFERENCIA,
    PRODUCTO_CATEGORIA_ID,
    PRODUCTO_ESTADO
} from '../../../constants/productos';
import { useAuth } from '../../../context/AuthContext';
import { productosService } from '../../../services/api';
import EliminarProducto from '../../Productos/EliminarProducto';
import Button from '../../UI/Button/Button';
import Tag from '../../UI/Tag/Tag';
import { FaEdit, FaTrash } from 'react-icons/fa';
import './ProductoCard.css';
import Modal from '../../UI/Modal/Modal';
import FormModal from '../../UI/Modal/FormModal';
import FormProducto from '../../Productos/FormProducto';
import { useProductos } from '../../../context/ProductosContext';

const ProductoCard = memo(({ producto }) => {
    const navigate = useNavigate();
    const { categorias } = useCategorias();
    const { agregarAlCarrito } = useCarrito();
    const { user } = useAuth();
    const { eliminarProducto } = useProductos();
    const { showError, showSuccess } = useToast();
    
    const [imagenCargada, setImagenCargada] = useState(false);
    const [mostrarControles, setMostrarControles] = useState(false);
    const [cantidad, setCantidad] = useState(1);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [modalEditar, setModalEditar] = useState(false);
    const [modalEliminar, setModalEliminar] = useState(false);
    const [productoEditar, setProductoEditar] = useState(null);
    const {
        [PRODUCTO_ID]: id,
        [PRODUCTO_NOMBRE]: nombre,
        [PRODUCTO_PRECIO]: precio,
        [PRODUCTO_PRECIO_OFERTA]: precioOferta,
        [PRODUCTO_PRECIO_TRANSFERENCIA]: precioTransferencia,
        [PRODUCTO_CATEGORIA_ID]: categoriaId,
        [PRODUCTO_ESTADO]: estado,
        imagenes = []
    } = producto;

    // Función para obtener la imagen principal
    const getImagenPrincipal = () => {
        if (imagenes && imagenes.length > 0) {
            const ruta = imagenes[0].ruta;
            if (ruta.startsWith('http')) return ruta;
            if (ruta.startsWith('/')) return ruta;
            // Si la ruta ya incluye 'uploads/', construir la URL completa
            if (ruta.startsWith('uploads/')) {
                return `${import.meta.env.VITE_API_URL || 'http://localhost/coheteslucero/api'}/${ruta}`;
            }
            // Si no, asumir que es solo el nombre del archivo
            return `${import.meta.env.VITE_API_URL || 'http://localhost/coheteslucero/api'}/uploads/${ruta}`;
        }
        return '/placeholder-image.jpg';
    };

    // Función para obtener el nombre de la categoría
    const getCategoriaNombre = (categoriaId) => {
        const categoria = categorias.find(cat => cat.id === categoriaId);
        return categoria ? categoria.nombre : 'Sin categoría';
    };

    // Función para formatear precio sin decimales
    const formatearPrecio = (valor) => {
        if (!valor && valor !== 0) return '0';
        return Math.round(Number(valor)).toLocaleString('es-AR', { 
            minimumFractionDigits: 0, 
            maximumFractionDigits: 0 
        });
    };

    // Función para renderizar los precios
    const renderPrecios = () => {
        const tieneOferta = precioOferta && precioOferta > 0;
        const tieneTransferencia = precioTransferencia && precioTransferencia > 0;

        return (
            <div className="producto-precios">
                {/* Espacio para precio original (siempre presente) */}
                <div className="precio-original-container">
                    {tieneOferta ? (
                        <span className="precio-original tachado">$ {formatearPrecio(precio)}</span>
                    ) : (
                        <span className="precio-original-placeholder"></span>
                    )}
                </div>
                
                {/* Espacio para precio actual y badge */}
                <div className="precio-actual-container">
                    {tieneOferta ? (
                        <div className="precio-actual-con-oferta">
                            <span className="precio-actual">$ {formatearPrecio(precioOferta)}</span>
                            <span className="badge-oferta">OFERTA</span>
                        </div>
                    ) : (
                        <div className="precio-actual-sin-oferta">
                            <span className="precio-actual">$ {formatearPrecio(precio)}</span>
                            <span className="badge-oferta-placeholder"></span>
                        </div>
                    )}
                </div>
                
                {/* Espacio para precio de transferencia */}
                <div className="precio-transferencia-container">
                    {tieneTransferencia ? (
                        <div className="precio-transferencia">
                            <span className="transferencia-texto">$ {formatearPrecio(precioTransferencia)} con Transferencia o depósito bancario</span>
                        </div>
                    ) : (
                        <div className="precio-transferencia-placeholder"></div>
                    )}
                </div>
            </div>
        );
    };

    const handleAgregarAlCarrito = () => {
        // Validar si el producto tiene stock
        if (estado === 'sin-stock' || estado === 'inactivo') {
            showError('No se puede agregar al carrito un producto sin stock');
            return;
        }
        
        if (!mostrarControles) {
            setMostrarControles(true);
        } else {
            agregarAlCarrito(producto, cantidad);
            setMostrarControles(false);
            setCantidad(1);
            showSuccess(`${cantidad} ${cantidad === 1 ? 'unidad' : 'unidades'} de "${nombre}" agregada${cantidad === 1 ? '' : 's'} al carrito`);
        }
    };

    const handleSumar = () => setCantidad(cantidad + 1);
    const handleRestar = () => setCantidad(cantidad > 1 ? cantidad - 1 : 1);
    const handleAbrirModal = () => navigate(`/productos/${id}`);
    const handleCerrarModal = () => setModalAbierto(false);

    const handleEditar = () => {
        setProductoEditar(producto);
        setModalEditar(true);
    };
    
    const handleEliminar = () => {
        setModalEliminar(true);
    };
    
    const handleEliminado = () => {
        setModalEliminar(false);
    };

    return (
        <>
        <div className="producto-card minimal">
            <div className="producto-imagen-container" onClick={handleAbrirModal} style={{ cursor: 'pointer' }}>
                {!imagenCargada && <div className="skeleton-loader" />}
                <img 
                    className={`producto-imagen ${imagenCargada ? 'loaded' : ''}`}
                    src={getImagenPrincipal()} 
                    alt={nombre}
                    loading="lazy"
                    srcSet={`${getImagenPrincipal()} 1x`}
                    sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
                    onLoad={() => setImagenCargada(true)}
                />
                {/* Estado visual del producto */}
                {estado === 'stock-bajo' && (
                    <span className="stock-bajo" role="status">Stock Bajo</span>
                )}
                {estado === 'sin-stock' && (
                    <span className="sin-stock" role="status">Sin Stock</span>
                )}
                {estado === 'inactivo' && (
                    <span className="sin-stock" role="status">Sin Stock</span>
                )}
            </div>
            <div className="producto-info minimal">
                <div className="producto-nombre minimal line-clamp-2" onClick={handleAbrirModal} style={{ cursor: 'pointer' }}>{nombre}</div>
                <div className="producto-categoria minimal">
                    <Tag color="primary">{getCategoriaNombre(categoriaId)}</Tag>
                </div>
                {renderPrecios()}
                <div className="producto-agregar minimal">
                    {!mostrarControles ? (
                        <button 
                            className="btn-agregar-carrito" 
                            onClick={handleAgregarAlCarrito}
                            disabled={estado === 'sin-stock' || estado === 'inactivo'}
                            style={{ 
                                opacity: (estado === 'sin-stock' || estado === 'inactivo') ? 0.5 : 1,
                                cursor: (estado === 'sin-stock' || estado === 'inactivo') ? 'not-allowed' : 'pointer'
                            }}
                            aria-label="Agregar al carrito"
                        >
                            Agregar al carrito
                        </button>
                    ) : (
                        <div className="agregar-controles">
                            <button 
                                className="btn-menos" 
                                onClick={handleRestar}
                                disabled={estado === 'sin-stock' || estado === 'inactivo'}
                            >-</button>
                            <span className="cantidad">{cantidad}</span>
                            <button 
                                className="btn-mas" 
                                onClick={handleSumar}
                                disabled={estado === 'sin-stock' || estado === 'inactivo'}
                            >+</button>
                            <button 
                                className="btn-confirmar" 
                                onClick={handleAgregarAlCarrito}
                                disabled={estado === 'sin-stock' || estado === 'inactivo'}
                            >
                                Añadir
                            </button>
                        </div>
                    )}
                </div>
                {/* Acciones de admin */}
                {user?.rol_nombre === 'admin' && (
                    <div className="producto-actions minimal">
                        <Button color="secondary" size="sm" icon={<FaEdit />} onClick={handleEditar}>
                            Editar
                        </Button>
                        <Button color="danger" size="sm" icon={<FaTrash />} onClick={handleEliminar}>
                            Eliminar
                        </Button>
                    </div>
                )}
            </div>
        </div>
        {/* Modal de edición */}
        <FormModal 
            isOpen={modalEditar} 
            onClose={() => setModalEditar(false)}
            title="Editar Producto"
            formType="lg"
        >
            <FormProducto producto={productoEditar} onClose={() => setModalEditar(false)} />
        </FormModal>
        
        {/* Modal de confirmación de eliminación */}
        <EliminarProducto 
            isOpen={modalEliminar} 
            onClose={handleEliminado} 
            productoId={id} 
            productoNombre={nombre} 
        />
        </>
    );
});

ProductoCard.displayName = 'ProductoCard';

export default ProductoCard; 