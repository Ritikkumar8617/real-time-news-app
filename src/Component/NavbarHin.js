import React from 'react';
import { Link, NavLink } from "react-router-dom";

const Navbar = ({ setLanguage }) => {
  return (
    <div>
      <nav className="navbar fixed-top bg-dark navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="#">RealNews</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/">Top</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/business">Business</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/crime">Crime</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/domestic">Domestic</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/education">Education</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/entertainment">Entertainment</NavLink>
              </li>
              <li>
                <div className="dropdown">
                  <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    More..
                  </button>
                  <ul className="dropdown-menu">
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/environment">Environment</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/food">Food</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/health">Health</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/lifestyle">Lifestyle</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/politics">Politics</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/science">Science</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/sports">Sports</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/technology">Technology</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/tourism">Tourism</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/world">World</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/other">Other</NavLink></li>
                  </ul>
                </div>
              </li>
            </ul>
            <span className="navbar-text">
              <div className="dropdown">
                <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Langauge
                </button>
                <ul className="dropdown-menu">
                  <li><button className="dropdown-item" onClick={() => setLanguage('en')}>English</button></li>
                  <li><button className="dropdown-item" onClick={() => setLanguage('hi')}>Hindi</button></li>
                </ul>
              </div>
            </span>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
