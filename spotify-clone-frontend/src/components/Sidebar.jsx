import React from 'react';
import './Sidebar.css';
import logo from '../assets/logo.jpg';
const Sidebar = () => {
  return (
    <div className="sidebar-container">
      <div className="sidebar-header">
        {/* Spotify Logo - Placeholder for now */}
        <img src={logo} alt="Spotify Logo" className="spotify-logo" />
      </div>
      <ul className="sidebar-nav">
        <li>
          <a href="#" className="active">
            <i className="fas fa-home"></i> Home
          </a>
        </li>
        <li>
          <a href="#">
            <i className="fas fa-search"></i> Search
          </a>
        </li>
        <li>
          <a href="#">
            <i className="fas fa-book"></i> Your Library
          </a>
        </li>
      </ul>

      <div className="sidebar-playlists">
        <p className="playlist-title">PLAYLISTS</p>
        <a href="#" className="create-playlist">
          <i className="fas fa-plus-square"></i> Create Playlist
        </a>
        <a href="#" className="liked-songs">
          <i className="fas fa-heart"></i> Liked Songs
        </a>
        <hr className="sidebar-divider"/>
        <ul className="playlist-list">
          <li><a href="#">70s Rock Anthems</a></li>
          <li><a href="#">Legendary</a></li>
          <li><a href="#">The '80s All Lined Up</a></li>
          <li><a href="#">Fierce Femmes</a></li>
          <li><a href="#">We love the 10s</a></li>
          <li><a href="#">My Playlist #74</a></li>
          <li><a href="#">Beast Mode</a></li>
          <li><a href="#">Spotify Testing</a></li>
          <li><a href="#">Viral 50 - Global</a></li>
          <li><a href="#">Your Time Capsule</a></li>
          <li><a href="#">My Playlist #73</a></li>
          <li><a href="#">My Playtest</a></li>
          <li><a href="#">Awesome2</a></li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
