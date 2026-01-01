import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductosProvider } from './context/ProductosContext';
import { CategoriasProvider } from './context/CategoriasContext';
import Layout from './Components/Layout/Layout';
import ErrorBoundary from './Components/UI/ErrorBoundary/ErrorBoundary';
const Home = lazy(() => import('./Pages/Home/Home'));
const Carrito = lazy(() => import('./Pages/Carrito/Carrito'));
const Catalogo = lazy(() => import('./Pages/Catalogo/Catalogo'));
const ProductoDetalle = lazy(() => import('./Pages/ProductoDetalle/ProductoDetalle'));
import { CarritoProvider } from './context/CarritoContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import FormProducto from './Components/Productos/FormProducto';
import EditarProducto from './Components/Productos/EditarProducto';
import Loader from './Components/UI/Loader/Loader';
import './App.css';

function App() {
    const isDevelopment = import.meta.env.MODE === 'development';
    // En desarrollo, usar '/' para que funcione desde la raíz
    // En producción, usar VITE_BASENAME si está definido, sino usar '/' (raíz del dominio)
    const basename = isDevelopment ? '/' : (import.meta.env.VITE_BASENAME || '/');

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simula carga inicial, puedes reemplazar con lógica real si lo deseas
        const timer = setTimeout(() => setLoading(false), 1200);
        return () => clearTimeout(timer);
    }, []);

    if (loading) return <Loader />;

    return (
        <AuthProvider>
            <CarritoProvider>
                <ToastProvider>
                    <Router basename={basename}>
                        <CategoriasProvider>
                            <ProductosProvider>
                                <Layout>
                                    <ErrorBoundary>
                                        <Suspense fallback={<Loader />}>
                                            <Routes>
                                                <Route path="/" element={<Home />} />
                                                <Route path="/carrito" element={<Carrito />} />
                                                <Route path="/productos" element={<Catalogo />} />
                                                <Route path="/productos/crear" element={<FormProducto />} />
                                                <Route path="/productos/editar/:id" element={<EditarProducto />} />
                                                <Route path="/productos/:id" element={<ProductoDetalle />} />
                                            </Routes>
                                        </Suspense>
                                    </ErrorBoundary>
                                </Layout>
                            </ProductosProvider>
                        </CategoriasProvider>
                    </Router>
                </ToastProvider>
            </CarritoProvider>
        </AuthProvider>
    );
}

export default App;
