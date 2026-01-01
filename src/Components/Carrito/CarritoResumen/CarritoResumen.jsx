import './CarritoResumen.css';

const CarritoResumen = ({ subtotal = 0, envio = 0, total = 0 }) => {
    return (
        <div className="carrito-resumen">
            <h2 className="resumen-titulo">Resumen del Pedido</h2>
            <div className="resumen-linea"><span>Subtotal</span><span>${subtotal.toLocaleString('es-AR', { maximumFractionDigits: 0 })}</span></div>
            <div className="resumen-total"><span>Total</span><span className="resumen-total-valor">${total.toLocaleString('es-AR', { maximumFractionDigits: 0 })}</span></div>
        </div>
    );
};

export default CarritoResumen; 