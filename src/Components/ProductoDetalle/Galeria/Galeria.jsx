import React from 'react';

const Galeria = ({ imagenPrincipal, imagenes = [], nombre, estado, imagenActual, setImagenActual }) => {
  return (
    <div className="producto-detalle-galeria">
      <div className="imagen-principal">
        <img src={imagenPrincipal} alt={nombre} className="producto-imagen-principal" />
        {estado === 'stock-bajo' && (<span className="stock-bajo-badge">Stock Bajo</span>)}
        {estado === 'sin-stock' && (<span className="sin-stock-badge">Sin Stock</span>)}
        {estado === 'inactivo' && (<span className="sin-stock-badge">Sin Stock</span>)}
      </div>
      {imagenes.length > 1 && (
        <div className="imagenes-miniaturas">
          {imagenes.map((imagen, index) => (
            <img
              key={index}
              src={`${import.meta.env.VITE_API_URL || 'http://localhost/coheteslucero/api'}/${imagen.ruta}`}
              alt={`${nombre} - Imagen ${index + 1}`}
              className={`miniatura ${index === imagenActual ? 'activa' : ''}`}
              onClick={() => setImagenActual(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Galeria;


