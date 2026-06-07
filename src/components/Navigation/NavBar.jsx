import React from 'react'

export const NavBar = ({ theme, toggleTheme }) => {
    return (
        <nav className="navbar">
            <h1 className="nav-logo">&#10092;&#10100; Gowtham &#10101;&#10093;</h1>
            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
                <button className="theme-toggle-btn" onClick={toggleTheme}>
                    {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
                </button>
            </div>
        </nav>
    )
}
