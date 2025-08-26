import { getMovieDetails, searchMovies } from './movieService';
import { MovieDetails, OMDBSearchResponse } from '@/types/movie';

global.fetch = jest.fn();
const mockFetch = fetch as jest.MockedFunction<typeof fetch>;

describe('MovieService Functions', () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  describe('searchMovies', () => {
    it('should search movies successfully', async () => {
      const mockResponse: OMDBSearchResponse = {
        Search: [
          {
            Title: 'Test Movie',
            Year: '2023',
            imdbID: 'tt1234567',
            Type: 'movie',
            Poster: 'https://example.com/poster.jpg',
            Rated: 'PG-13',
            Released: '01 Jan 2023',
            Runtime: '120 min',
            Genre: 'Action, Drama',
            Director: 'Test Director',
            Writer: 'Test Writer',
            Actors: 'Test Actor',
            Plot: 'Test plot',
            Language: 'English',
            Country: 'USA',
            Awards: 'Test awards',
            Ratings: [],
            Metascore: '80',
            imdbRating: '8.5',
            imdbVotes: '1000',
            DVD: 'N/A',
            BoxOffice: '$100M',
            Production: 'Test Studio',
            Website: 'N/A',
            Response: 'True'
          }
        ],
        totalResults: '1',
        Response: 'True'
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await searchMovies('test');

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockResponse);
    });

    it('should throw error when API returns false response', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ Response: 'False', Error: 'Movie not found!' }),
      } as Response);

      await expect(searchMovies('invalid')).rejects.toThrow('Movie not found!');
    });

    it('should throw error when HTTP request fails', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      } as Response);

      await expect(searchMovies('test')).rejects.toThrow('Erro ao carregar posts: 404');
    });
  });

  describe('getMovieDetails', () => {
    it('should fetch movie details successfully', async () => {
      const mockMovieDetails: MovieDetails = {
        Title: 'Test Movie',
        Year: '2023',
        Rated: 'PG-13',
        Released: '01 Jan 2023',
        Runtime: '120 min',
        Genre: 'Action, Drama',
        Director: 'Test Director',
        Writer: 'Test Writer',
        Actors: 'Test Actor',
        Plot: 'Full test plot description',
        Language: 'English',
        Country: 'USA',
        Awards: 'Test awards',
        Poster: 'https://example.com/poster.jpg',
        Ratings: [
          { Source: 'Internet Movie Database', Value: '8.5/10' }
        ],
        Metascore: '80',
        imdbRating: '8.5',
        imdbVotes: '1000',
        imdbID: 'tt1234567',
        Type: 'movie',
        DVD: 'N/A',
        BoxOffice: '$100M',
        Production: 'Test Studio',
        Website: 'N/A',
        Response: 'True'
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockMovieDetails,
      } as Response);

      const result = await getMovieDetails('tt1234567');

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockMovieDetails);
    });
  });
});
