import React from 'react';
import './Footer.css';
import UnikuoDeveloper from './UnikuoDeveloper';

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>Acerca de Fuegos Artificiales Saturno</h3>
                    <p>Tu proveedor de confianza en fuegos artificiales</p>
                    <p>Productos de calidad para iluminar tus celebraciones</p>
                </div>
                <div className="footer-section">
                    <h3>Contacto</h3>
                    <p>Teléfono: +54 9 2954 80-7171</p>
                    <p>WhatsApp: +54 9 2954 80-7171</p>
                    <p>Dirección: Av. México 1002, Santa Rosa, La Pampa</p>
                </div>
                <div className="footer-section">
                    <h3>Síguenos</h3>
                    <div className="social-links">
                        <a href="https://wa.me/message/S2RRINXDQ5KPM1" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                        <a href="https://www.instagram.com/explosiondealegria_santarosa?igsh=MXU5M3p2NTBlZGpwaA%3D%3D" target="_blank" rel="noopener noreferrer">Instagram</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Fuegos Artificiales Saturno. Todos los derechos reservados.</p>
            </div>
            <UnikuoDeveloper />
        </footer>
    );
};

export default Footer; 