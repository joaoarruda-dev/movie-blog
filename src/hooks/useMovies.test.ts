import { renderHook, act } from '@testing-library/react';
import { useMovies } from './useMovies';
import * as movieService from '@/services/movieService';
import { OMDBSearchResponse } from '@/types/movie';

jest.mock('@/services/movieService');
const mockSearchMovies = movieService.searchMovies as jest.MockedFunction<typeof movieService.searchMovies>;

describe('useMovies', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return fetchMovies and refresh functions', () => {
    const { result } = renderHook(() => useMovies());

    expect(typeof result.current.fetchMovies).toBe('function');
    expect(typeof result.current.refresh).toBe('function');
  });

  it('should fetch movies successfully', async () => {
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
      totalResults: '10',
      Response: 'True'
    };

    mockSearchMovies.mockResolvedValueOnce(mockResponse);

    const { result } = renderHook(() => useMovies());

    const response = await act(async () => {
      return await result.current.fetchMovies('test movie');
    });

    expect(mockSearchMovies).toHaveBeenCalledWith('test movie', 1);
    expect(response).toEqual(mockResponse);
  });

  it('should handle error when fetching movies fails', async () => {
    const errorMessage = 'API Error';
    mockSearchMovies.mockRejectedValueOnce(new Error(errorMessage));

    const { result } = renderHook(() => useMovies());

    const response = await act(async () => {
      return await result.current.fetchMovies('test movie');
    });

    expect(mockSearchMovies).toHaveBeenCalledWith('test movie', 1);
    expect(response).toEqual({
      error: errorMessage
    });
  });

  it('should call fetchMovies with page 1 when refresh is called', async () => {
    const mockResponse: OMDBSearchResponse = {
      Search: [],
      totalResults: '0',
      Response: 'True'
    };

    mockSearchMovies.mockResolvedValueOnce(mockResponse);

    const { result } = renderHook(() => useMovies());

    await act(async () => {
      result.current.refresh('test movie');
    });

    expect(mockSearchMovies).toHaveBeenCalledWith('test movie', 1);
  });
});
