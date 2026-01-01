import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useProductos } from '../../../context/ProductosContext';
import ProductoCard from '../../Catalogo/ProductoCard/ProductoCard';
import './ProductosDestacados.css';

const ProductosDestacados = () => {
    const navigate = useNavigate();
    const { productos, loading: productosLoading } = useProductos();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    // Obtener productos destacados (productos con oferta o los más populares)
    const productosDestacados = productos
        .filter(producto => {
            // Mostrar productos con oferta o activos
            const tieneOferta = producto.precio_oferta && producto.precio_oferta > 0;
            const esActivo = producto.estado === 'activo';
            return esActivo && (tieneOferta || producto.precio > 0);
        })
        .slice(0, 8); // Limitar a 8 productos

    useEffect(() => {
        setLoading(productosLoading);
    }, [productosLoading]);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex + 4 >= productosDestacados.length ? 0 : prevIndex + 4
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex - 4 < 0 ? Math.max(0, productosDestacados.length - 4) : prevIndex - 4
        );
    };



    if (loading) {
        return (
            <section className="productos-destacados">
                <div className="destacados-container">
                    <h2 className="destacados-title">Productos Destacados</h2>
                    <div className="destacados-loading">Cargando productos...</div>
                </div>
            </section>
        );
    }

    const visibleProducts = productosDestacados.slice(currentIndex, currentIndex + 4);

    return (
        <section className="productos-destacados">
            <div className="destacados-container">
                <h2 className="destacados-title">Productos Destacados</h2>
                
                <div className="destacados-carousel">
                    <button 
                        className="destacados-carousel-btn prev" 
                        onClick={prevSlide}
                        aria-label="Productos anteriores"
                    >
                        <FaChevronLeft />
                    </button>

                    <div className="destacados-grid">
                        {visibleProducts.map((producto) => (
                            <ProductoCard key={producto.id} producto={producto} />
                        ))}
                    </div>

                    <button 
                        className="destacados-carousel-btn next" 
                        onClick={nextSlide}
                        aria-label="Siguientes productos"
                    >
                        <FaChevronRight />
                    </button>
                </div>

                <div className="destacados-ver-mas-container">
                    <button 
                        className="destacados-ver-mas-btn"
                        onClick={() => navigate('/productos')}
                    >
                        VER TODO EL CATÁLOGO
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ProductosDestacados; 