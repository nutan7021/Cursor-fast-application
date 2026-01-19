import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getSongDetails } from '../services/jiosaavnApi';
import './SongDetailPage.css';

const SongDetailPage = () => {
  const { id } = useParams();
  const [song, setSong] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSong = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getSongDetails(id);
        if (data) {
          setSong(data);
        } else {
          setError('Song not found.');
        }
      } catch (err) {
        setError('Failed to fetch song details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchSong();
    }
  }, [id]);

  if (loading) {
    return <div className="song-detail-container"><p>Loading song details...</p></div>;
  }

  if (error) {
    return <div className="song-detail-container"><p className="error-message">{error}</p></div>;
  }

  if (!song) {
    return <div className="song-detail-container"><p>No song selected.</p></div>;
  }

  // Find the highest quality download URL
  const highestQualityAudio = song.downloadUrl?.reduce((prev, current) => {
    const prevQuality = parseInt(prev.quality.replace('kbps', ''));
    const currentQuality = parseInt(current.quality.replace('kbps', ''));
    return (prevQuality > currentQuality) ? prev : current;
  }, { quality: '0kbps', url: '' });

  return (
    <div className="song-detail-container">
      <div className="song-header">
        <img src={song.image[2]?.url || song.image[1]?.url || song.image[0]?.url} alt={song.name} className="song-album-art" />
        <div className="song-info">
          <p className="song-type">SONG</p>
          <h1 className="song-title-detail">{song.name}</h1>
          <p className="song-artist-detail">{song.artists.primary.map(artist => artist.name).join(', ')}</p>
          <p className="song-album-name">Album: {song.album.name}</p>
        </div>
      </div>
      <div className="audio-player-section">
        {highestQualityAudio && highestQualityAudio.url ? (
          <audio controls autoPlay className="audio-player">
            <source src={highestQualityAudio.url} type="audio/mp4" />
            Your browser does not support the audio element.
          </audio>
        ) : (
          <p className="error-message">Audio not available for this song.</p>
        )}
      </div>
    </div>
  );
};

export default SongDetailPage;
