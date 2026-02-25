const API_KEY = "d309839510d43568b1fa40d2d69cb22a";

const requests = {
  fetchTrending: `/trending/movie/week?api_key=${API_KEY}`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}`,
  fetchRecent: `/movie/now_playing?api_key=${API_KEY}`,
};

export default requests;