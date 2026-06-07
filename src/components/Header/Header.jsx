import React from 'react'
import My_Pics from "../../images/my_pic_1.png"
import linkedin from "../../images/icons8-linkedin.svg"
import github from "../../images/icons8-github.svg"
import twitter from "../../images/icons8-twitter.svg"
import telegram from "../../images/icons8-telegram-app.svg"

export const Header = () => {
    return (
        <section className="header-section" id="home">
            <div className="header-mesh-gradient"></div>
            <header className="header">
                <div className="header-intro">
                    <div className="achievement-badges">
                        <span className="badge">🏆 Best-Team Award (TCS)</span>
                        <span className="badge">🌟 M&C Hall of Fame</span>
                    </div>
                    <h1>
                        Hello, I'm <br />
                        <strong className="rainbow-text">
                            Gowtham <br /> Anburavi</strong>
                    </h1>
                    <p className="header-value-statement">
                        Accomplished Frontend Developer specializing in React, TypeScript, and Redux. Proven ability to enhance performance by up to 40% and boost user satisfaction by 50%.
                    </p>
                    
                    <div className="skill-chips">
                        <span className="chip">React.js</span>
                        <span className="chip">TypeScript</span>
                        <span className="chip">Redux Toolkit</span>
                        <span className="chip">Next.js</span>
                        <span className="chip">Material-UI</span>
                        <span className="chip">Tailwind CSS</span>
                    </div>

                    <div className="header-actions">
                        <a href="#projects" className="cta-btn primary-cta">View Projects</a>
                        <div className="header-social-logos">
                            <a href="https://www.linkedin.com/in/gowthamanburavi" target="_blank" rel="noopener noreferrer">
                                <img src={linkedin.src || linkedin} alt="linkedin" />
                            </a>
                            <a href="https://github.com/gowthamanburavi" target="_blank" rel="noopener noreferrer">
                                <img src={github.src || github} alt="github" />
                            </a>
                            <a href="https://twitter.com/GowthamAnburavi" target="_blank" rel="noopener noreferrer">
                                <img src={twitter.src || twitter} alt="twitter" />
                            </a>
                            <a href="https://t.me/gtmar" target="_blank" rel="noopener noreferrer">
                                <img src={telegram.src || telegram} alt="telegram" />
                            </a>
                        </div>
                    </div>
                </div>

                <figure className="header-image-container">
                    <img className="header-image" src={My_Pics.src || My_Pics} alt="Gowtham" />
                    <div className="floating-badge experience-badge">
                        <strong>6+</strong>
                        <span>Years Pro Exp</span>
                    </div>
                </figure>
            </header>
        </section>
    )
}
