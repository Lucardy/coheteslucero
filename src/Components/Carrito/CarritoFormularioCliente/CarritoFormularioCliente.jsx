import React from 'react';
import Input from '../../UI/Input/Input';
import Textarea from '../../UI/Textarea/Textarea';
import RadioGroup from '../../UI/RadioGroup/RadioGroup';
import './CarritoFormularioCliente.css';

const CarritoFormularioCliente = ({ formData, onInputChange, errors }) => {
    const metodoPagoOptions = [
        { value: 'efectivo', label: 'Efectivo' },
        { value: 'transferencia', label: 'Transferencia' }
    ];

    return (
        <div className="formulario-cliente">
            <h2 className="formulario-titulo">Datos del Cliente</h2>
            
            <Input
                label="Nombre Completo"
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={onInputChange}
                error={errors.nombre}
                valid={formData.nombre && !errors.nombre}
                required
                placeholder="Ingrese su nombre completo"
            />

            <Input
                label="Teléfono"
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={onInputChange}
                error={errors.telefono}
                valid={formData.telefono && !errors.telefono}
                required
                placeholder="Ingrese su teléfono"
                inputMode="numeric"
                maxLength={20}
            />

            <Textarea
                label="Aclaraciones (opcional)"
                name="aclaraciones"
                value={formData.aclaraciones}
                onChange={onInputChange}
                error={errors.aclaraciones}
                valid={formData.aclaraciones && !errors.aclaraciones}
                placeholder="Aclaraciones adicionales..."
                rows={3}
            />

            <RadioGroup
                label="Método de Pago"
                name="metodoPago"
                options={metodoPagoOptions}
                value={formData.metodoPago}
                onChange={onInputChange}
                error={errors.metodoPago}
                required
            />
        </div>
    );
};

export default CarritoFormularioCliente; 