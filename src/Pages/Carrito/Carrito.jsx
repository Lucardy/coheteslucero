import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CarritoItems from '../../Components/Carrito/CarritoItems/CarritoItems';
import CarritoResumen from '../../Components/Carrito/CarritoResumen/CarritoResumen';
import CarritoFormularioCliente from '../../Components/Carrito/CarritoFormularioCliente/CarritoFormularioCliente';
import CarritoBotonesAccion from '../../Components/Carrito/CarritoBotonesAccion/CarritoBotonesAccion';
import { useCarrito } from '../../context/CarritoContext';
import { useToast } from '../../context/ToastContext';
import './Carrito.css';

const numeroWhatsApp = '5492231234567'; // Cambia por el número real

const Carrito = () => {
    const navigate = useNavigate();
    const { carrito, total, actualizarCantidad, eliminarDelCarrito, vaciarCarrito } = useCarrito();
    const { showSuccess, showError } = useToast();
    const [formData, setFormData] = useState({
        nombre: '',
        telefono: '',
        aclaraciones: '',
        metodoPago: 'efectivo'
    });
    const [errors, setErrors] = useState({});

    const validateField = (name, value) => {
        switch (name) {
            case 'nombre':
                if (!value || !value.trim()) return 'El nombre es requerido';
                if (value.trim().length < 2) return 'El nombre es demasiado corto';
                return '';
            case 'telefono':
                if (!value || !value.trim()) return 'El teléfono es requerido';
                if (!/^\d{1,20}$/.test(value)) return 'El teléfono debe tener entre 1 y 20 dígitos';
                return '';
            default:
                return '';
        }
    };
    const [copiado, setCopiado] = useState(false);
    const subtotal = carrito.reduce((acc, item) => acc + (item.precio_oferta && item.precio_oferta > 0 ? item.precio_oferta : item.precio) * item.cantidad, 0);
    const envio = 0;

    const handleInputChange = (e) => {
        const { name } = e.target;
        let { value } = e.target;
        if (name === 'telefono') {
            value = value.replace(/\D/g, '').slice(0, 20);
        }
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    };

    const handleContinuarComprando = () => {
        navigate('/productos');
    };

    const handleEliminarDelCarrito = (productoId) => {
        // Encontrar el producto antes de eliminarlo para mostrar su nombre
        const producto = carrito.find(item => item.id === productoId);
        if (producto) {
            eliminarDelCarrito(productoId);
            showSuccess(`${producto.cantidad} ${producto.cantidad === 1 ? 'unidad' : 'unidades'} de "${producto.nombre}" eliminada${producto.cantidad === 1 ? '' : 's'} del carrito`);
        }
    };

    const validarFormulario = () => {
        const nuevosErrores = {};
        
        nuevosErrores.nombre = validateField('nombre', formData.nombre);
        nuevosErrores.telefono = validateField('telefono', formData.telefono);

        setErrors(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const isFormValid = !validateField('nombre', formData.nombre) && !validateField('telefono', formData.telefono);

    const getProductImage = (product) => {
        if (product.imagenes && product.imagenes.length > 0) {
            const primeraImagen = product.imagenes[0];
            if (primeraImagen && primeraImagen.url) {
                return primeraImagen.url;
            }
        }
        return '/uploads/no-image.png';
    };

    const generarMensajePedido = () => {
        const productos = carrito.map(item => {
            const codigo = item.codigo ? ` [${item.codigo}]` : '';
            return `- ${item.nombre}${codigo} x${item.cantidad} ($${item.precio} c/u)`;
        }).join('\n');
        const metodoPagoTexto = {
            efectivo: 'Efectivo',
            transferencia: 'Transferencia'
        }[formData.metodoPago];
        
        let mensaje = `*Nuevo Pedido*\n\n*Productos:*\n${productos}\n\n*Total:* $${total}\n\n`;
        
        // Solo incluir datos del cliente si están completados
        if (formData.nombre || formData.telefono) {
            mensaje += `*Datos del Cliente:*\n`;
            if (formData.nombre) mensaje += `- Nombre: ${formData.nombre}\n`;
            if (formData.telefono) mensaje += `- Teléfono: ${formData.telefono}\n`;
            mensaje += '\n';
        }
        
        // Solo incluir aclaraciones si están completadas
        if (formData.aclaraciones) {
            mensaje += `*Aclaraciones:*\n${formData.aclaraciones}\n\n`;
        }
        
        mensaje += `*Método de Pago:*\n${metodoPagoTexto}`;
        return mensaje;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const mensaje = generarMensajePedido();
        const whatsappUrl = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
        window.open(whatsappUrl, '_blank');
        showSuccess('¡Pedido enviado por WhatsApp!');
    };

    const handleCopyOrder = async () => {
        const mensaje = generarMensajePedido();
        try {
            await navigator.clipboard.writeText(mensaje);
            setCopiado(true);
            showSuccess('¡Pedido copiado al portapapeles!');
            setTimeout(() => setCopiado(false), 2000);
        } catch (err) {
            console.error('Error al copiar al portapapeles:', err);
            try {
                const textarea = document.createElement('textarea');
                textarea.value = mensaje;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                setCopiado(true);
                showSuccess('¡Pedido copiado al portapapeles!');
                setTimeout(() => setCopiado(false), 2000);
            } catch (err2) {
                console.error('Error en el método alternativo de copia:', err2);
                showError('No se pudo copiar el pedido. Por favor, intentá nuevamente.');
                setCopiado(false);
            }
        }
    };

    if (carrito.length === 0) {
        return (
            <div className="carrito-page">
                <div className="carrito-container">
                    <h1>Carrito de Compras</h1>
                    <div className="carrito-vacio">
                        <p>Tu carrito está vacío</p>
                        <button 
                            className="btn-continuar" 
                            onClick={handleContinuarComprando}
                        >
                            Continuar Comprando
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="carrito-page">
            <div className="carrito-container">
                <h1>Carrito de Compras</h1>
                <div style={{ display:'flex', gap:'0.5rem', justifyContent:'space-between', alignItems:'center', marginBottom:'1.2rem' }}>
                    <button 
                        className="btn-continuar" 
                        onClick={handleContinuarComprando}
                        style={{ alignSelf: 'flex-start' }}
                    >
                        Continuar comprando
                    </button>
                    <button 
                        className="btn-continuar" 
                        onClick={vaciarCarrito}
                        style={{ background:'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)' }}
                    >
                        Vaciar carrito
                    </button>
                </div>
                <div className="carrito-content">
                    <div className="carrito-main-left">
                        <CarritoItems
                            items={carrito}
                            onRemove={handleEliminarDelCarrito}
                            onUpdateQuantity={actualizarCantidad}
                            getProductImage={getProductImage}
                        />
                        <CarritoResumen subtotal={subtotal} envio={envio} total={total} />
                    </div>
                    <div className="carrito-side">
                        <form onSubmit={handleSubmit}>
                            <CarritoFormularioCliente
                                formData={formData}
                                onInputChange={handleInputChange}
                                errors={errors}
                            />
                            <CarritoBotonesAccion
                                onCopiar={handleCopyOrder}
                                onWhatsApp={handleSubmit}
                                disabled={carrito.length === 0}
                                copiado={copiado}
                            />
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Carrito; 