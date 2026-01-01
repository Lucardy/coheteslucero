import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../UI/Button/Button';
import './Hero.css';

const Hero = () => {
    const navigate = useNavigate();
    const [isTextAnimated, setIsTextAnimated] = useState(false);
    
    useEffect(() => {
        setIsTextAnimated(true);
    }, []);

    return (
        <section className="hero" id="inicio">
            {/* Estrellas de fondo animadas */}
            <div className="stars-container">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="star"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${2 + Math.random() * 3}s`
                        }}
                    />
                ))}
            </div>

            {/* Partículas de fuego */}
            <div className="fire-particles">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="fire-particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            bottom: `${Math.random() * 30}%`,
                            animationDelay: `${Math.random() * 2}s`,
                            animationDuration: `${3 + Math.random() * 2}s`
                        }}
                    />
                ))}
            </div>

            {/* Contenido principal */}
            <div className="hero-content">
                <div className={`hero-text ${isTextAnimated ? 'hero-text-animated' : ''}`}>
                    <h1 className="hero-title">
                        <span className="hero-title-line">FUEGOS ARTIFICIALES</span>
                        <span className="hero-title-line hero-title-accent">SATURNO</span>
                    </h1>
                    <p className="hero-subtitle">
                        Ilumina tus celebraciones con los mejores fuegos artificiales
                    </p>
                    <p className="hero-description">
                        Explosión de colores, magia y emoción en cada evento
                    </p>
                    <div className="hero-buttons">
                        <Button 
                            color="primary" 
                            size="lg" 
                            onClick={() => navigate('/productos')}
                            className="hero-button hero-button-primary"
                        >
                            VER CATÁLOGO
                        </Button>
                        <Button 
                            color="secondary" 
                            size="lg" 
                            onClick={() => navigate('/productos')}
                            className="hero-button hero-button-secondary"
                        >
                            EXPLORAR
                        </Button>
                    </div>
                </div>
            </div>

            {/* Efectos de brillo */}
            <div className="glow-effect glow-effect-1"></div>
            <div className="glow-effect glow-effect-2"></div>
            <div className="glow-effect glow-effect-3"></div>
        </section>
    );
};

export default Hero;
