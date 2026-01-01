import React, { createContext, useState, useContext, useEffect } from 'react';
import {
    PRODUCTO_PRECIO,
    PRODUCTO_PRECIO_OFERTA
} from '../constants/productos';

const CarritoContext = createContext();

export const useCarrito = () => {
    const context = useContext(CarritoContext);
    if (!context) {
        throw new Error('useCarrito debe ser usado dentro de un CarritoProvider');
    }
    return context;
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

export const CarritoProvider = ({ children }) => {
    const [carrito, setCarrito] = useState([]);
    const [total, setTotal] = useState(0);

    // Cargar carrito desde localStorage al iniciar
    useEffect(() => {
        const carritoGuardado = localStorage.getItem('carrito');
        if (carritoGuardado) {
            setCarrito(JSON.parse(carritoGuardado));
        }
    }, []);

    // Guardar carrito en localStorage cuando cambie
    useEffect(() => {
        localStorage.setItem('carrito', JSON.stringify(carrito));
        calcularTotal();
    }, [carrito]);

    const agregarAlCarrito = (producto, cantidad = 1) => {
        setCarrito(prevCarrito => {
            const productoExistente = prevCarrito.find(item => item.id === producto.id);
            
            if (productoExistente) {
                return prevCarrito.map(item =>
                    item.id === producto.id
                        ? { ...item, cantidad: item.cantidad + cantidad }
                        : item
                );
            }
            
            return [...prevCarrito, { ...producto, cantidad }];
        });
    };

    const eliminarDelCarrito = (productoId) => {
        setCarrito(prevCarrito => prevCarrito.filter(item => item.id !== productoId));
    };

    const actualizarCantidad = (productoId, nuevaCantidad) => {
        if (nuevaCantidad < 1) return;
        
        setCarrito(prevCarrito =>
            prevCarrito.map(item =>
                item.id === productoId
                    ? { ...item, cantidad: nuevaCantidad }
                    : item
            )
        );
    };

    const vaciarCarrito = () => {
        setCarrito([]);
    };

    const calcularTotal = () => {
        const nuevoTotal = carrito.reduce((total, item) => {
            return total + (getPrecioProducto(item) * item.cantidad);
        }, 0);
        setTotal(nuevoTotal);
    };

    const value = {
        carrito,
        total,
        agregarAlCarrito,
        eliminarDelCarrito,
        actualizarCantidad,
        vaciarCarrito
    };

    return (
        <CarritoContext.Provider value={value}>
            {children}
        </CarritoContext.Provider>
    );
}; 