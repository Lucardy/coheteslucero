import React from 'react';
import { FaRocket } from 'react-icons/fa';
import './Loader.css';

const Loader = () => {
    return (
        <div className="loader-overlay">
            {/* Estrellas de fondo animadas */}
            <div className="loader-stars-container">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="loader-star"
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
            <div className="loader-fire-particles">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="loader-fire-particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            bottom: `${Math.random() * 30}%`,
                            animationDelay: `${Math.random() * 2}s`,
                            animationDuration: `${3 + Math.random() * 2}s`
                        }}
                    />
                ))}
            </div>

            {/* Efectos de brillo */}
            <div className="loader-glow-effect loader-glow-effect-1"></div>
            <div className="loader-glow-effect loader-glow-effect-2"></div>
            <div className="loader-glow-effect loader-glow-effect-3"></div>

            <div className="loader-content">
                <div className="loader-logo">
                    <span className="loader-logo-text">
                        <span className="loader-logo-main">FUEGOS ARTIFICIALES</span>
                        <span className="loader-logo-accent">SATURNO</span>
                    </span>
                </div>
                <div className="loader-rocket-container">
                    <FaRocket className="loader-rocket" />
                    <div className="loader-rocket-trail"></div>
                </div>
            </div>
        </div>
    );
};

export default Loader; 