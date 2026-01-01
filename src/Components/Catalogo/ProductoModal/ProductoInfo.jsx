import React, { useState } from 'react';
import { useCategorias } from '../../../context/CategoriasContext';
import { useCarrito } from '../../../context/CarritoContext';
import AgregarAlCarrito from '../../UI/AgregarAlCarrito/AgregarAlCarrito';
import TallesModal from '../TallesModal/TallesModal';
import {
    PRODUCTO_PRECIO,
    PRODUCTO_PRECIO_OFERTA,
    PRODUCTO_PRECIO_TRANSFERENCIA
} from '../../../constants/productos';
import './ProductoInfo.css';

const ProductoInfo = ({ producto }) => {
    const { categorias } = useCategorias();
    const { agregarAlCarrito } = useCarrito();
    const [tallesModalOpen, setTallesModalOpen] = useState(false);

    const {
        nombre,
        [PRODUCTO_PRECIO]: precio,
        [PRODUCTO_PRECIO_OFERTA]: precioOferta,
        [PRODUCTO_PRECIO_TRANSFERENCIA]: precioTransferencia,
        categoria_id,
        descripcion
    } = producto;

    const categoriaNombre = categorias.find(cat => cat.id === categoria_id)?.nombre || 'Sin categoría';

    // Función para renderizar los precios
    const renderPrecios = () => {
        const tieneOferta = precioOferta && precioOferta > 0;
        const tieneTransferencia = precioTransferencia && precioTransferencia > 0;

        return (
            <div className="pm-precios">
                {tieneOferta ? (
                    <div className="pm-precio-oferta">
                        <span className="pm-precio-original tachado">$ {precio.toLocaleString('es-AR', { maximumFractionDigits: 0 })}</span>
                        <span className="pm-precio-actual">$ {precioOferta.toLocaleString('es-AR', { maximumFractionDigits: 0 })}</span>
                    </div>
                ) : (
                    <div className="pm-precio-normal">
                        <span className="pm-precio-actual">$ {precio.toLocaleString('es-AR', { maximumFractionDigits: 0 })}</span>
                    </div>
                )}
                {tieneTransferencia && (
                    <div className="pm-precio-transferencia">
                        <span className="pm-transferencia-texto">Abonando por transferencia $ {precioTransferencia.toLocaleString('es-AR', { maximumFractionDigits: 0 })}</span>
                    </div>
                )}
            </div>
        );
    };

    const handleAgregarAlCarrito = (producto, cantidad) => {
        agregarAlCarrito(producto, cantidad);
    };

    return (
        <div className="pm-info-col">
            <h2 className="pm-title">{nombre}</h2>
            <div className="pm-category">{categoriaNombre}</div>
            {descripcion && <div className="pm-desc">{descripcion}</div>}
            {renderPrecios()}
            <AgregarAlCarrito
                producto={producto}
                onAgregar={handleAgregarAlCarrito}
                disabled={producto.estado === 'sin-stock' || producto.estado === 'inactivo'}
            />
        </div>
    );
};

export default ProductoInfo; 