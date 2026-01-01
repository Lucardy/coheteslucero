import React from 'react';
import Hero from '../../Components/Sections/Hero/Hero';
import ProductosDestacados from '../../Components/Sections/ProductosDestacados/ProductosDestacados';
import Nosotros from '../../Components/Sections/Nosotros/Nosotros';
import Testimonios from '../../Components/Sections/Testimonios/Testimonios';
import Contacto from '../../Components/Sections/Contacto/Contacto';
import Ubicacion from '../../Components/Sections/Ubicacion/Ubicacion';
import './Home.css';

const Home = () => {
    return (
        <div className="home">
            <Hero />
            
            <ProductosDestacados />
            
            {/* <section className="home-section" id="nosotros">
                <div className="section-container">
                    <Nosotros />
                </div>
            </section> */}

            <section className="home-section" id="testimonios">
                <div className="section-container">
                    <Testimonios />
                </div>
            </section>

            <section className="home-section" id="contacto">
                <div className="section-container">
                    <Contacto />
                </div>
            </section>

            <section className="home-section" id="ubicacion">
                <div className="section-container">
                    <Ubicacion />
                </div>
            </section>
        </div>
    );
};

export default Home; 