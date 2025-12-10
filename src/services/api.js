const API_KEY = "cf039bb380a6cb6494cebac6a35ac9b0";
const BASE_URL = "https://api.themoviedb.org/3";

// Get popular movies
export async function getPopularMovies(page = 1) {
  try {
   
    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`
    );
    
    if (!response.ok) throw new Error("Failed to fetch popular movies");
    
    const data = await response.json();
    return { results: data.results, totalPages: data.total_pages };
    
  } catch (err) {
    console.error(err);
    // Return empty array so the app doesn't crash
    return { results: [], totalPages: 1 };
  }
}


export async function searchMovies(query, page = 1) {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=${page}`
    );
    
    if (!response.ok) throw new Error("Failed to search movies");
    
    const data = await response.json();
    return { results: data.results, totalPages: data.total_pages };
    
  } catch (err) {
    console.error(err);
    return { results: [], totalPages: 1 };
  }
}