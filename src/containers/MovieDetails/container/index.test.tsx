import { render, screen, waitFor, act } from '@testing-library/react';
import { MovieDetailsContainer } from './index';
import { searchMovies, getMovieDetails } from '@/services/movieService';
import { MovieDetails } from '@/types/movie';

jest.mock('@/services/movieService');

interface MockPresentationProps {
  movie: MovieDetails | null;
  loading: boolean;
  error?: string | null;
  refetch?: () => void;
}

jest.mock('../presentation', () => ({
  MovieDetailsPresentation: ({ movie, loading, error, refetch }: MockPresentationProps) => (
    <div data-testid="movie-details-presentation">
      <span data-testid="movie-title">{movie?.Title || 'no-movie'}</span>
      <span data-testid="loading-state">{loading ? 'loading' : 'not-loading'}</span>
      <span data-testid="error-state">{error || 'no-error'}</span>
      <button data-testid="refetch-btn" onClick={refetch}>Refetch</button>
    </div>
  ),
}));

const mockSearchMovies = searchMovies as jest.MockedFunction<typeof searchMovies>;
const mockGetMovieDetails = getMovieDetails as jest.MockedFunction<typeof getMovieDetails>;

  const createMockSearchMovie = (overrides = {}) => ({
    Title: 'Test Movie',
    Year: '2024',
    Rated: 'PG-13',
    Released: '01 Jan 2024',
    Runtime: '120 min',
    Genre: 'Action',
    Director: 'Test Director',
    Writer: 'Test Writer',
    Actors: 'Test Actor',
    Plot: 'Test plot',
    Language: 'English',
    Country: 'USA',
    Awards: 'Test awards',
    Poster: 'test.jpg',
    Ratings: [],
    Metascore: '80',
    imdbRating: '8.0',
    imdbVotes: '1000',
    imdbID: 'tt1234567',
    Type: 'movie',
    DVD: '01 Mar 2024',
    BoxOffice: '$100,000,000',
    Production: 'Test Studio',
    Website: 'http://test.com',
    Response: 'True',
    ...overrides,
  });

describe('MovieDetailsContainer', () => {
  const mockMovie: MovieDetails = {
    Title: 'Test Movie',
    Year: '2024',
    Rated: 'PG-13',
    Released: '01 Jan 2024',
    Runtime: '120 min',
    Genre: 'Action',
    Director: 'Test Director',
    Writer: 'Test Writer',
    Actors: 'Test Actor',
    Plot: 'Test plot',
    Language: 'English',
    Country: 'USA',
    Awards: 'Test awards',
    Poster: 'test-poster.jpg',
    Ratings: [],
    Metascore: '80',
    imdbRating: '8.0',
    imdbVotes: '1000',
    imdbID: 'tt1234567',
    Type: 'movie',
    DVD: '01 Mar 2024',
    BoxOffice: '$100,000,000',
    Production: 'Test Studio',
    Website: 'http://test.com',
    Response: 'True',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('loads and displays movie successfully', async () => {
    mockSearchMovies.mockResolvedValue({
      Search: [createMockSearchMovie({ imdbID: 'tt1234567', Title: 'Test Movie', Year: '2024' })],
      totalResults: '1',
      Response: 'True',
    });
    mockGetMovieDetails.mockResolvedValue(mockMovie);

    await act(async () => {
      render(<MovieDetailsContainer movieId="test-movie" />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('movie-title')).toHaveTextContent('Test Movie');
      expect(screen.getByTestId('loading-state')).toHaveTextContent('not-loading');
      expect(screen.getByTestId('error-state')).toHaveTextContent('no-error');
    });
  });

  it('handles movie not found error', async () => {
    mockSearchMovies.mockResolvedValue({
      Search: [],
      totalResults: '0',
      Response: 'False',
    });

    await act(async () => {
      render(<MovieDetailsContainer movieId="nonexistent-movie" />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('error-state')).toHaveTextContent('Filme "Nonexistent Movie" não encontrado');
      expect(screen.getByTestId('loading-state')).toHaveTextContent('not-loading');
    });
  });

  it('handles search API error', async () => {
    mockSearchMovies.mockRejectedValue(new Error('API Error'));

    await act(async () => {
      render(<MovieDetailsContainer movieId="test-movie" />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('error-state')).toHaveTextContent('API Error');
      expect(screen.getByTestId('loading-state')).toHaveTextContent('not-loading');
    });
  });

   it('handles search API error without Error instance', async () => {
    mockSearchMovies.mockRejectedValue('API Error');

    await act(async () => {
      render(<MovieDetailsContainer movieId="test-movie" />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('error-state')).toHaveTextContent('Erro ao carregar os detalhes do filme');
      expect(screen.getByTestId('loading-state')).toHaveTextContent('not-loading');
    });
  });

  it('handles movie details API error', async () => {
    mockSearchMovies.mockResolvedValue({
      Search: [createMockSearchMovie({ imdbID: 'tt1234567', Title: 'Test Movie', Year: '2024' })],
      totalResults: '1',
      Response: 'True',
    });
    mockGetMovieDetails.mockRejectedValue(new Error('Details API Error'));

    await act(async () => {
      render(<MovieDetailsContainer movieId="test-movie" />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('error-state')).toHaveTextContent('Details API Error');
      expect(screen.getByTestId('loading-state')).toHaveTextContent('not-loading');
    });
  });

  it('handles refetch functionality', async () => {
    mockSearchMovies
      .mockResolvedValueOnce({
        Search: [],
        totalResults: '0',
        Response: 'False',
      })
      .mockResolvedValueOnce({
        Search: [createMockSearchMovie({ imdbID: 'tt1234567', Title: 'Test Movie', Year: '2024' })],
        totalResults: '1',
        Response: 'True',
      });
    
    mockGetMovieDetails.mockResolvedValue(mockMovie);

    await act(async () => {
      render(<MovieDetailsContainer movieId="test-movie" />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('error-state')).not.toHaveTextContent('no-error');
    });

    await act(async () => {
      screen.getByTestId('refetch-btn').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('movie-title')).toHaveTextContent('Test Movie');
      expect(screen.getByTestId('error-state')).toHaveTextContent('no-error');
    });
  });

   it('handles refetch functionality with error', async () => {
    mockSearchMovies
      .mockResolvedValueOnce({
        Search: [],
        totalResults: '0',
        Response: 'False',
      })
      .mockResolvedValueOnce({
        Search: [],
        totalResults: '0',
        Response: 'False',
      });
    
    mockGetMovieDetails.mockResolvedValue(mockMovie);

    await act(async () => {
      render(<MovieDetailsContainer movieId="test-movie" />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('error-state')).not.toHaveTextContent('no-error');
    });

    await act(async () => {
      screen.getByTestId('refetch-btn').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('movie-title')).toHaveTextContent('no-movie');
      expect(screen.getByTestId('error-state')).toHaveTextContent('Test Movie');
    });
  });

  it('handles refetch functionality with error', async () => {
    mockSearchMovies
      .mockResolvedValueOnce({
        Search: [],
        totalResults: '0',
        Response: 'False',
      })
      .mockRejectedValue("Failed to fetch");
    
    mockGetMovieDetails.mockResolvedValue(mockMovie);

    await act(async () => {
      render(<MovieDetailsContainer movieId="test-movie" />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('error-state')).not.toHaveTextContent('no-error');
    });

    await act(async () => {
      screen.getByTestId('refetch-btn').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('movie-title')).toHaveTextContent('no-movie');
      expect(screen.getByTestId('error-state')).toHaveTextContent('Erro ao carregar os detalhes do filme');
    });
  });

  it('formats movie ID correctly', async () => {
    mockSearchMovies.mockResolvedValue({
      Search: [createMockSearchMovie({ imdbID: 'tt1234567', Title: 'The Amazing Movie', Year: '2024' })],
      totalResults: '1',
      Response: 'True',
    });
    mockGetMovieDetails.mockResolvedValue(mockMovie);

    await act(async () => {
      render(<MovieDetailsContainer movieId="the-amazing-movie" />);
    });

    await waitFor(() => {
      expect(mockSearchMovies).toHaveBeenCalledWith('The Amazing Movie');
    });
  });

  it('shows loading state initially', () => {
    mockSearchMovies.mockImplementation(() => new Promise(() => {}));

    render(<MovieDetailsContainer movieId="test-movie" />);

    expect(screen.getByTestId('loading-state')).toHaveTextContent('loading');
  });
});
