import React, { useEffect, useState } from 'react';
import Card from './Card';
import './RecentlyPlayedSection.css';
import { getRandomSongIds, getSongDetails } from '../services/jiosaavnApi';

const RecentlyPlayedSection = () => {
  const [recentlyPlayedCards, setRecentlyPlayedCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecentlyPlayedData = async () => {
      try {
        setLoading(true);
        setError(null);
        // Fetch random song IDs for the "Recently played" section
        const randomIds = await getRandomSongIds('bollywood hits', 4, 30); // Get 4 random IDs from a pool of 30 bollywood hits

        if (randomIds && randomIds.length > 0) {
          const songDetailsPromises = randomIds.map(id => getSongDetails(id));
          const songDetails = await Promise.all(songDetailsPromises);
          
          const formattedCards = songDetails.filter(Boolean).map(song => ({
            id: song.id,
            image: song.image[2]?.url || song.image[1]?.url || song.image[0]?.url || 'https://via.placeholder.com/150',
            title: song.name,
            subtitle: song.artists.primary.map(artist => artist.name).join(', '),
          }));
          setRecentlyPlayedCards(formattedCards);
        } else {
          setError('No recently played songs found.');
        }
      } catch (err) {
        setError('Failed to fetch recently played data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentlyPlayedData();
  }, []);

  return (
    <div className="recently-played-section-container">
      <div className="section-header">
        <h2 className="section-title">Recently played</h2>
        <a href="#" className="see-all-link">SEE ALL</a>
      </div>
      {loading && <p>Loading recently played...</p>}
      {error && <p className="error-message">{error}</p>}
      {!loading && !error && (
        <div className="recently-played-cards-grid">
          {recentlyPlayedCards.map(card => (
            <Card key={card.id} id={card.id} image={card.image} title={card.title} subtitle={card.subtitle} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentlyPlayedSection;
