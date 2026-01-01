import React from 'react';
import Button from '../../UI/Button/Button';
import {
    PRODUCTO_PRECIO,
    PRODUCTO_PRECIO_OFERTA
} from '../../../constants/productos';
import './CarritoItems.css';

const CarritoItems = ({ items, onUpdateQuantity, onRemove }) => {
    // Función para obtener la imagen principal
    const getImagenPrincipal = (producto) => {
        if (producto.imagenes && producto.imagenes.length > 0) {
            const ruta = producto.imagenes[0].ruta;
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

    // Función para obtener el precio correcto del producto
    const getPrecioProducto = (producto) => {
        const precioOferta = producto[PRODUCTO_PRECIO_OFERTA];
        const precioNormal = producto[PRODUCTO_PRECIO];
        
        // Si hay precio de oferta y es mayor que 0, usar el precio de oferta
        if (precioOferta && precioOferta > 0) {
            return precioOferta;
        }
        
        return precioNormal;
    };

    // Función para renderizar el precio con etiqueta de oferta
    const renderPrecioCarrito = (producto) => {
        const precioOferta = producto[PRODUCTO_PRECIO_OFERTA];
        const precioNormal = producto[PRODUCTO_PRECIO];
        const precioFinal = getPrecioProducto(producto);
        
        if (precioOferta && precioOferta > 0) {
            return (
                <div className="carrito-precio-oferta">
                    <span className="carrito-precio-original tachado">${precioNormal.toLocaleString('es-AR', { maximumFractionDigits: 0 })}</span>
                    <span className="carrito-precio-actual">${precioFinal.toLocaleString('es-AR', { maximumFractionDigits: 0 })}</span>
                    <span className="carrito-oferta-badge">Oferta</span>
                </div>
            );
        }
        
        return <span className="carrito-precio-normal">${precioFinal.toLocaleString('es-AR', { maximumFractionDigits: 0 })}</span>;
    };

    if (items.length === 0) {
        return (
            <div className="carrito-items carrito-vacio">
                <p>No hay productos en el carrito</p>
            </div>
        );
    }

    return (
        <div className="carrito-items">
            <div className="carrito-items-header">
                <div>Img</div>
                <div>Producto</div>
                <div>Cant.</div>
                <div>Precio</div>
                <div>Subt.</div>
                <div></div>
            </div>
            {items.map((item) => (
                <div key={item.id} className="carrito-item">
                    <img 
                        src={getImagenPrincipal(item)} 
                        alt={item.nombre} 
                        className="item-imagen"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/placeholder-image.jpg';
                        }}
                    />
                    <div className="item-nombre-simple">{item.nombre}</div>
                    <div className="item-cantidad-col">
                        <Button
                            onClick={() => onUpdateQuantity(item.id, item.cantidad - 1)}
                            disabled={item.cantidad <= 1}
                            variant="outline"
                            size="small"
                            className="cantidad-btn"
                            aria-label="Disminuir cantidad"
                        >
                            −
                        </Button>
                        <span className="cantidad-valor">{item.cantidad}</span>
                        <Button
                            onClick={() => onUpdateQuantity(item.id, item.cantidad + 1)}
                            variant="outline"
                            size="small"
                            className="cantidad-btn"
                            aria-label="Aumentar cantidad"
                        >
                            +
                        </Button>
                    </div>
                    <div className="item-precio-col">
                        {renderPrecioCarrito(item)}
                    </div>
                    <div className="item-subtotal-col">
                        ${(getPrecioProducto(item) * item.cantidad).toLocaleString('es-AR', { maximumFractionDigits: 0 })}
                    </div>
                    <Button
                        onClick={() => onRemove(item.id)}
                        variant="danger"
                        size="small"
                        className="item-eliminar"
                        aria-label="Eliminar producto"
                    >
                        <svg 
                            width="14" 
                            height="14" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                        >
                            <path d="M3 6h18"></path>
                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                        </svg>
                    </Button>
                </div>
            ))}
        </div>
    );
};

export default CarritoItems; 