import React, { useEffect, useState } from 'react';
import './NowPlayingBar.css';
import { getSongDetails } from '../services/jiosaavnApi';

const NowPlayingBar = () => {
  const [currentSong, setCurrentSong] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCurrentSong = async () => {
      try {
        setLoading(true);
        // Using a known song ID for demonstration (e.g., from a search result)
        const songId = 'JioSaavn-eXw8pBvGggA'; // This is an example ID, replace with a real one if you have it
        const data = await getSongDetails(songId);
        if (data) {
          setCurrentSong({
            title: data.name,
            artist: data.artists.primary.map(artist => artist.name).join(', '),
            image: data.image[1]?.url || data.image[0]?.url || 'https://via.placeholder.com/60',
            // Assuming a duration in seconds is available and converting it to MM:SS
            duration: data.duration ? new Date(data.duration * 1000).toISOString().substr(14, 5) : '0:00',
            // For simplicity, progress is hardcoded; in a real app, this would be dynamic
            progress: '0:15',
            progressPercent: 5, // Example: 5% progress
          });
        }
      } catch (err) {
        setError('Failed to load current song.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCurrentSong();
  }, []);

  return (
    <div className="now-playing-bar-container">
      {loading && <p>Loading song...</p>}
      {error && <p className="error-message">{error}</p>}
      {!loading && !error && currentSong && (
        <>
          <div className="current-song-info">
            <img src={currentSong.image} alt="Album Art" className="album-art" />
            <div className="song-details">
              <p className="song-title">{currentSong.title}</p>
              <p className="song-artist">{currentSong.artist}</p>
            </div>
            <i className="far fa-heart"></i> {/* Heart icon for liking song */}
          </div>

          <div className="playback-controls">
            <div className="control-buttons">
              <i className="fas fa-random"></i>
              <i className="fas fa-step-backward"></i>
              <button className="play-pause-button"><i className="fas fa-play"></i></button>
              <i className="fas fa-step-forward"></i>
              <i className="fas fa-redo"></i>
            </div>
            <div className="progress-bar-container">
              <span className="current-time">{currentSong.progress}</span>
              <div className="progress-bar-base">
                <div className="progress-bar-fill" style={{ width: `${currentSong.progressPercent}%` }}></div>
              </div>
              <span className="total-time">{currentSong.duration}</span>
            </div>
          </div>

          <div className="volume-controls">
            <i className="fas fa-volume-up"></i>
            <div className="volume-bar-base">
              <div className="volume-bar-fill" style={{ width: '70%' }}></div>
            </div>
            <i className="fas fa-expand"></i>
          </div>
        </>
      )}
    </div>
  );
};

export default NowPlayingBar;
