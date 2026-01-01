import React from 'react';
import './Ubicacion.css';

const Ubicacion = () => {
    return (
        <section className="ubicacion-section" id="ubicacion">
            <div className="ubicacion-container">
                <div className="ubicacion-header">
                    <h2>Nuestra Ubicación</h2>
                    <p>Encontranos en Av. México 1002, Santa Rosa, La Pampa</p>
                </div>

                <div className="mapa-container">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1903.6471846666468!2d-64.28682011366026!3d-36.63745325675757!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95c2cc5774bf2301%3A0xd7f654d06b5c5b66!2sAv.%20M%C3%A9xico%201002%201050%20b8003%2C%20L6304CPM%20Santa%20Rosa%2C%20La%20Pampa!5e0!3m2!1ses!2sar!4v1762901814265!5m2!1ses!2sar" 
                        width="100%" 
                        height="450" 
                        style={{ border: 0 }} 
                        allowFullScreen="" 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ubicación de Fuegos Artificiales Saturno"
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default Ubicacion; 