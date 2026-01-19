import React from 'react';
import './Header.css';
import logo from '../assets/logo.jpg';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  return (
    <div className="header-container">
      <div className="navigation-buttons">
        <button className="nav-button" onClick={() => navigate(-1)}><i className="fas fa-chevron-left"></i></button>
        <button className="nav-button" onClick={() => navigate(1)}><i className="fas fa-chevron-right"></i></button>
      </div>
      <div className="user-profile">
        <img src={logo} alt="User Avatar" className="user-avatar" />
        <span className="username">Muse</span>
        <i className="fas fa-caret-down"></i>
      </div>
    </div>
  );
};

export default Header;
