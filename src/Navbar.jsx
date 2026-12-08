import React from 'react';
function Navbar(){
    return(
        <>
        <nav className="navbar navbar-expand-lg fixed-top">
            <div className="container-fluid px-3 px-lg-3">
                <a href="#home" className="navbar-brand text-white fw-bold">NAJMUDEEN SAIT M</a>
                <button className="navbar-toggler bg-light"
                 type="button" data-bs-toggle="collapse"
                 data-bs-target="#navbarMenu"
                 aria-expanded="false"
                 aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
                <div className="collapse navbar-collapse" id="navbarMenu">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <a className="nav-link text-white" href="#home">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-white" href="#about">About</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-white" href="#education">Education</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-white" href="#skills">Skills</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-white" href="#projects">Projects</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-white" href="#contact">Contact</a>
                        </li>
                    </ul>
                    
                </div>
            </div>

        </nav>
        </>
    )
}
export default Navbar