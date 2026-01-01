import React from 'react';
import { PRODUCTO_PRECIO, PRODUCTO_PRECIO_OFERTA, PRODUCTO_PRECIO_TRANSFERENCIA } from '../../../constants/productos';

// Función para formatear precio sin decimales
const formatearPrecio = (valor) => {
  if (!valor && valor !== 0) return '0';
  return Math.round(Number(valor)).toLocaleString('es-AR', { 
    minimumFractionDigits: 0, 
    maximumFractionDigits: 0 
  });
};

const Precios = ({ producto }) => {
  if (!producto) return null;
  const precio = producto[PRODUCTO_PRECIO];
  const oferta = producto[PRODUCTO_PRECIO_OFERTA];
  const transferencia = producto[PRODUCTO_PRECIO_TRANSFERENCIA];
  const tieneOferta = oferta && oferta > 0;
  const tieneTransferencia = transferencia && transferencia > 0;
  return (
    <div className="pd-precios">
      {tieneOferta ? (
        <div className="pd-precio-oferta">
          <span className="pd-precio-original tachado">$ {formatearPrecio(precio)}</span>
          <span className="pd-precio-actual">$ {formatearPrecio(oferta)}</span>
        </div>
      ) : (
        <div className="pd-precio-normal">
          <span className="pd-precio-actual">$ {formatearPrecio(precio)}</span>
        </div>
      )}
      {tieneTransferencia && (
        <div className="pd-precio-transferencia">
          <span className="pd-transferencia-texto">Abonando por transferencia $ {formatearPrecio(transferencia)}</span>
        </div>
      )}
    </div>
  );
};

export default Precios;


