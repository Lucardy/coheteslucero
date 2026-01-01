import React, { useState } from 'react';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Testimonios.css';

const Testimonios = () => {
    const testimonios = [
        {
            nombre: "Juan Rodrigues",
            cargo: "Cliente",
            texto: "Excelente calidad y muy buena atención. Los cohetes fueron espectaculares para el cumpleaños de mi hijo. Definitivamente volveré."
        },
        {
            nombre: "Daniel V",
            cargo: "Cliente",
            texto: "Rápida atención y entrega. Me ayudaron a elegir lo mejor para una fiesta sorpresa. Los precios son muy accesibles. ¡Super recomendado!"
        },
        {
            nombre: "Roy Rodriguez",
            cargo: "Cliente",
            texto: "Excelente atención y muy buenos precios. Compré bengalas y cohetes para mi casamiento y fueron el éxito de la noche."
        },
        {
            nombre: "Bibiana Spinardi",
            cargo: "Cliente",
            texto: "Muy buena atención, te asesoran sobre qué productos usar según la ocasión. Los valores son razonables y la calidad es excelente."
        },
        {
            nombre: "Fernando Jesus",
            cargo: "Cliente",
            texto: "Rapidez, calidad de productos y excelente atención. Los precios son muy accesibles y tienen una variedad increíble. Recomendable 100%."
        },
        {
            nombre: "Gabriel Matozza",
            cargo: "Cliente",
            texto: "Gente amable y muy conocedora del tema. Compré fuegos para el 15 de mi hija y fue un espectáculo increíble. Calidad excelente."
        },
        {
            nombre: "María González",
            cargo: "Cliente",
            texto: "Increíble experiencia. Compré varios productos para una celebración familiar y todos quedaron encantados. Atención personalizada y calidad excelente."
        },
        {
            nombre: "Carlos Martínez",
            cargo: "Cliente",
            texto: "Muy buenos precios y calidad superior. Para eventos grandes siempre confío en ellos. El catálogo es amplio y siempre encuentran lo que necesito."
        },
        {
            nombre: "Ana Fernández",
            cargo: "Cliente",
            texto: "Excelente servicio y productos de primera calidad. Compré bengalas y cohetes para el cumpleaños de mi nieto y fue mágico. Atención cálida y profesional."
        },
        {
            nombre: "Roberto Sánchez",
            cargo: "Cliente",
            texto: "Muy contento con la compra. Me asesoraron perfectamente para un evento corporativo. Productos de excelente calidad y precios justos."
        }
    ];

    const [testimonioActual, setTestimonioActual] = useState(0);

    const siguienteTestimonio = () => {
        setTestimonioActual((prev) => (prev + 1) % testimonios.length);
    };

    const anteriorTestimonio = () => {
        setTestimonioActual((prev) => (prev - 1 + testimonios.length) % testimonios.length);
    };

    return (
        <section className="testimonios-section" id="testimonios">
            <div className="testimonios-container">
                <div className="testimonios-header">
                    <h2>Lo que dicen nuestros clientes</h2>
                    <p>Experiencias reales de quienes confían en nosotros</p>
                </div>

                <div className="testimonios-carousel">
                    <button className="carousel-button prev" onClick={anteriorTestimonio}>
                        <FaChevronLeft />
                    </button>

                    <div className="testimonio-card">
                        <FaQuoteLeft className="quote-icon" />
                        <p className="testimonio-text">{testimonios[testimonioActual].texto}</p>
                        <div className="testimonio-info">
                            <div className="testimonio-details">
                                <h3>{testimonios[testimonioActual].nombre}</h3>
                                <p>{testimonios[testimonioActual].cargo}</p>
                            </div>
                        </div>
                    </div>

                    <button className="carousel-button next" onClick={siguienteTestimonio}>
                        <FaChevronRight />
                    </button>
                </div>

                <div className="testimonios-dots">
                    {testimonios.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === testimonioActual ? 'active' : ''}`}
                            onClick={() => setTestimonioActual(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonios; 