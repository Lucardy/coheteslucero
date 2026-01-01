import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import CarritoWidget from '../../Carrito/CarritoWidget/CarritoWidget';
import LoginButton from '../../Auth/LoginButton/LoginButton';
import UserMenu from '../../Auth/userMenu/UserMenu';
import { useAuth } from '../../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isMenuOpen) {
            document.body.classList.add('menu-open');
        } else {
            document.body.classList.remove('menu-open');
        }
    }, [isMenuOpen]);

    const scrollToSection = (sectionId) => {
        setIsMenuOpen(false);
        
        // Si estamos en la página principal, hacer scroll a la sección
        if (location.pathname === '/') {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        } else {
            // Si estamos en otra página, navegar a la página principal y luego hacer scroll
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) {
                    element.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 100);
        }
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <>
            <nav className={`cohetes-navbar ${isScrolled ? 'cohetes-navbar-scrolled' : ''}`} role="navigation" aria-label="Navegación principal">
                <div className="cohetes-navbar-background"></div>
                <div className="cohetes-navbar-container">
                    <Link to="/" className="cohetes-navbar-logo">
                        <span className="cohetes-navbar-logo-text">
                            <span className="cohetes-navbar-logo-main">FUEGOS ARTIFICIALES</span>
                            <span className="cohetes-navbar-logo-accent">SATURNO</span>
                        </span>
                    </Link>

                    <button 
                        className="cohetes-menu-icon" 
                        onClick={toggleMenu}
                        aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>

                    <ul className={isMenuOpen ? 'cohetes-nav-menu cohetes-nav-menu-active' : 'cohetes-nav-menu'}>
                        <li className="cohetes-nav-item">
                            <button 
                                className="cohetes-nav-link" 
                                onClick={() => scrollToSection('inicio')}
                            >
                                Inicio
                            </button>
                        </li>
                        <li className="cohetes-nav-item">
                            <button 
                                className="cohetes-nav-link" 
                                onClick={() => {
                                    setIsMenuOpen(false);
                                    navigate('/productos');
                                }}
                            >
                                Catálogo
                            </button>
                        </li>
                        <li className="cohetes-nav-item">
                            <button 
                                className="cohetes-nav-link" 
                                onClick={() => scrollToSection('nosotros')}
                            >
                                Nosotros
                            </button>
                        </li>
                        <li className="cohetes-nav-item">
                            <button 
                                className="cohetes-nav-link" 
                                onClick={() => scrollToSection('testimonios')}
                            >
                                Testimonios
                            </button>
                        </li>
                        <li className="cohetes-nav-item">
                            <button 
                                className="cohetes-nav-link" 
                                onClick={() => scrollToSection('contacto')}
                            >
                                Contacto
                            </button>
                        </li>
                        <li className="cohetes-nav-item">
                            <button 
                                className="cohetes-nav-link" 
                                onClick={() => scrollToSection('ubicacion')}
                            >
                                Ubicación
                            </button>
                        </li>
                    </ul>

                    <div className="cohetes-nav-icons">
                        <CarritoWidget />
                        {isAuthenticated ? <UserMenu /> : <LoginButton />}
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
