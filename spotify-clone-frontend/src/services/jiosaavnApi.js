const BASE_URL = 'http://127.0.0.1:8000/api'; // Pointing to our Django backend proxy

export const searchSongs = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/search-songs/?query=${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.data; // Assuming your Django proxy returns data in the same format
  } catch (error) {
    console.error("Error searching songs:", error);
    return [];
  }
};

export const getSongDetails = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/get-song-details/?ids=${id}`); // Changed 'id' to 'ids'
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.data[0]; // Still assuming your Django proxy returns data.data as an array
  } catch (error) {
    console.error(`Error fetching song details for ID ${id}:`, error);
    return null;
  }
};

export const getAlbumDetails = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/get-album-details/?id=${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.data; // Assuming your Django proxy returns data in the same format
  } catch (error) {
    console.error(`Error fetching album details for ID ${id}:`, error);
    return null;
  }
};

export const getRandomSongIds = async (query = 'latest hits', limit = 6, pool_size = 50) => {
  try {
    const response = await fetch(`${BASE_URL}/get-random-song-ids/?query=${encodeURIComponent(query)}&limit=${limit}&pool_size=${pool_size}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.ids; // Assuming your Django proxy returns an object with an 'ids' array
  } catch (error) {
    console.error(`Error fetching random song IDs:`, error);
    return [];
  }
};