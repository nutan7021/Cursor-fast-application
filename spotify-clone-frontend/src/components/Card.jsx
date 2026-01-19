import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Card.css';

const Card = ({ id, image, title, subtitle }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    if (id) {
      navigate(`/song/${id}`);
    }
  };

  return (
    <div className="card-container" onClick={handleCardClick}>
      <img src={image} alt={title} className="card-image" />
      <div className="card-info">
        <h3 className="card-title">{title}</h3>
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
      </div>
      {/* Play button overlay - will be added later with interactivity */}
      <div className="play-button-overlay">
        <i className="fas fa-play-circle"></i>
      </div>
    </div>
  );
};

export default Card;
