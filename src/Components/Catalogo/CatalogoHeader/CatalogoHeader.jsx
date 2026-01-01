import React from 'react';
import Button from '../../UI/Button/Button';
import { FaPlus, FaFilter, FaTimes } from 'react-icons/fa';

const CatalogoHeader = ({
  isAuthenticated,
  isMobile,
  mostrarFiltros,
  onToggleFiltros,
  onOpenCrearProducto,
  onOpenCrearCategoria,
}) => {
  return (
    <div className="catalogo-header">
      <h1>Catálogo de Productos</h1>
      {isAuthenticated && (
        <div className="catalogo-actions">
          <Button color="minimal" size="md" icon={<FaPlus />} onClick={onOpenCrearProducto}>
            Crear producto
          </Button>
          <Button color="minimal" size="md" icon={<FaPlus />} onClick={onOpenCrearCategoria}>
            Crear categoría
          </Button>
        </div>
      )}
      {isMobile && (
        <button
          className="btn-filtros"
          onClick={onToggleFiltros}
          aria-label={mostrarFiltros ? 'Ocultar filtros' : 'Mostrar filtros'}
          aria-expanded={mostrarFiltros}
        >
          {mostrarFiltros ? <FaTimes /> : <FaFilter />}
          {mostrarFiltros ? 'Ocultar Filtros' : 'Filtros'}
        </button>
      )}
    </div>
  );
};

export default CatalogoHeader;


