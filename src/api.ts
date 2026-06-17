import axios from 'axios';

// Default generic key for demo purposes
export const DEFAULT_API_KEY = '3d1cb94d909aab088231f5af899dffdc';

export const getApiKey = () => {
  return localStorage.getItem('tmdb_api_key') || DEFAULT_API_KEY;
};

export const setApiKey = (key: string) => {
  localStorage.setItem('tmdb_api_key', key);
};

export const tmdbApi = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
});

// Add interceptor to automatically inject the API key
tmdbApi.interceptors.request.use((config) => {
  config.params = config.params || {};
  config.params.api_key = getApiKey();
  return config;
});

export const searchMovies = async (query: string, page = 1) => {
  const response = await tmdbApi.get('/search/movie', {
    params: {
      query,
      page,
      include_adult: false,
    },
  });
  return response.data;
};

export const getPopularMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/popular', {
    params: {
      page,
    },
  });
  return response.data;
};

export const getMovieDetails = async (id: number) => {
  const response = await tmdbApi.get(`/movie/${id}`, {
    params: {
      append_to_response: 'credits,videos',
    },
  });
  return response.data;
};

export const getImageUrl = (path: string | null, size: 'w200' | 'w500' | 'original' = 'w500', fallbackType: 'poster' | 'backdrop' | 'profile' = 'poster') => {
  if (!path) {
    if (fallbackType === 'backdrop') return 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop';
    if (fallbackType === 'profile') return 'https://via.placeholder.com/200x300?text=No+Image';
    return 'https://via.placeholder.com/500x750?text=No+Image';
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
