import React, { useEffect, useState } from 'react';
import Card from './Card';
import './GreetingSection.css';
import { getRandomSongIds, getSongDetails } from '../services/jiosaavnApi';

const GreetingSection = () => {
  const [greetingCards, setGreetingCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGreetingData = async () => {
      try {
        setLoading(true);
        setError(null);
        // Fetch random song IDs
        const randomIds = await getRandomSongIds('top songs', 6, 50); // Get 6 random IDs from a pool of 50 top songs

        if (randomIds && randomIds.length > 0) {
          const songDetailsPromises = randomIds.map(id => getSongDetails(id));
          const songDetails = await Promise.all(songDetailsPromises);
          
          const formattedCards = songDetails.filter(Boolean).map(song => ({
            id: song.id,
            image: song.image[1]?.url || song.image[0]?.url || 'https://via.placeholder.com/60',
            title: song.name,
            subtitle: song.artists.primary.map(artist => artist.name).join(', '),
          }));
          setGreetingCards(formattedCards);
        } else {
          setError('No random songs found.');
        }
      } catch (err) {
        setError('Failed to fetch music data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGreetingData();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="greeting-section-container">
      <h2 className="greeting-title">{getGreeting()}</h2>
      {loading && <p>Loading music...</p>}
      {error && <p className="error-message">{error}</p>}
      {!loading && !error && (
        <div className="greeting-cards-grid">
          {greetingCards.map(card => (
            <Card key={card.id} id={card.id} image={card.image} title={card.title} subtitle={card.subtitle} />
          ))}
        </div>
      )}
    </div>
  );
};

export default GreetingSection;
