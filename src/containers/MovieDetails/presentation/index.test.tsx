import { render, screen, fireEvent } from '@testing-library/react';
import { MovieDetailsPresentation } from './index';
import { MovieDetails } from '@/types/movie';

jest.mock('@/components/Loading', () => ({
  Loading: ({ title, subtitle }: { title: string; subtitle: string }) => (
    <div data-testid="loading">
      <span data-testid="loading-title">{title}</span>
      <span data-testid="loading-subtitle">{subtitle}</span>
    </div>
  ),
}));

jest.mock('@/components/ScrollToTopButton', () => ({
  ScrollToTopButton: () => <button data-testid="scroll-to-top">Scroll to Top</button>,
}));

jest.mock('next/link', () => {
  const MockLink = ({ children, href, ...props }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  );
  MockLink.displayName = 'MockLink';
  return MockLink;
});

jest.mock('next/image', () => {
  const MockImage = ({ src, alt, onError, fill, ...props }: {
    src: string;
    alt: string;
    onError?: (e: React.SyntheticEvent<HTMLImageElement, Event>) => void;
    fill?: boolean;
    [key: string]: unknown;
  }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img 
      src={src} 
      alt={alt} 
      onError={onError}
      data-testid="movie-poster"
      data-fill={fill}
      {...props} 
    />
  );
  MockImage.displayName = 'MockImage';
  return MockImage;
});

describe('MovieDetailsPresentation', () => {
  const mockMovie: MovieDetails = {
    Title: 'Test Movie',
    Year: '2024',
    Rated: 'PG-13',
    Released: '01 Jan 2024',
    Runtime: '120 min',
    Genre: 'Action, Adventure',
    Director: 'Test Director',
    Writer: 'Test Writer',
    Actors: 'Test Actor 1, Test Actor 2',
    Plot: 'This is a test movie plot description.',
    Language: 'English',
    Country: 'USA',
    Awards: 'Test Award Winner',
    Poster: 'https://test-poster.jpg',
    Ratings: [
      { Source: 'Rotten Tomatoes', Value: '85%' },
      { Source: 'Metacritic', Value: '75/100' },
    ],
    Metascore: '75',
    imdbRating: '8.5',
    imdbVotes: '10,000',
    imdbID: 'tt1234567',
    Type: 'movie',
    DVD: '01 Mar 2024',
    BoxOffice: '$100,000,000',
    Production: 'Test Studio',
    Website: 'https://test-movie.com',
    Response: 'True',
  };

  it('renders loading state', () => {
    render(<MovieDetailsPresentation movie={null} loading={true} />);

    expect(screen.getByTestId('loading')).toBeInTheDocument();
    expect(screen.getByTestId('loading-title')).toHaveTextContent('Carregando filme...');
    expect(screen.getByTestId('loading-subtitle')).toHaveTextContent('Buscando informações detalhadas do filme');
  });

  it('renders error state with retry functionality', () => {
    const mockRefetch = jest.fn();
    render(
      <MovieDetailsPresentation 
        movie={null} 
        loading={false} 
        error="Filme não encontrado" 
        refetch={mockRefetch}
      />
    );

    expect(screen.getByText('Ops! Algo deu errado')).toBeInTheDocument();
    expect(screen.getByText('Filme não encontrado')).toBeInTheDocument();

    const retryButton = screen.getByText('Tentar novamente');
    expect(retryButton).toBeInTheDocument();
    
    fireEvent.click(retryButton);
    expect(mockRefetch).toHaveBeenCalledTimes(1);

    expect(screen.getByText('Voltar ao início')).toBeInTheDocument();
  });

  it('renders movie details successfully', () => {
    render(<MovieDetailsPresentation movie={mockMovie} loading={false} />);

    expect(screen.getByText('Test Movie')).toBeInTheDocument();
    expect(screen.getByText('2024')).toBeInTheDocument();
    expect(screen.getByText('120 min')).toBeInTheDocument();
    expect(screen.getByText('PG-13')).toBeInTheDocument();

    expect(screen.getByText('Action')).toBeInTheDocument();
    expect(screen.getByText('Adventure')).toBeInTheDocument();

    expect(screen.getByText('This is a test movie plot description.')).toBeInTheDocument();
    expect(screen.getByText('Test Director')).toBeInTheDocument();
    expect(screen.getByText('Test Writer')).toBeInTheDocument();
    expect(screen.getByText('Test Actor 1, Test Actor 2')).toBeInTheDocument();

    expect(screen.getByTestId('movie-poster')).toHaveAttribute('src', 'https://test-poster.jpg');
    expect(screen.getByTestId('movie-poster')).toHaveAttribute('alt', 'Poster do filme Test Movie');
  });

  it('renders ratings section', () => {
    render(<MovieDetailsPresentation movie={mockMovie} loading={false} />);

    expect(screen.getByText('Avaliações')).toBeInTheDocument();
    expect(screen.getByText('Rotten Tomatoes')).toBeInTheDocument();
    expect(screen.getByText('85%')).toBeInTheDocument();
    expect(screen.getByText('Metacritic')).toBeInTheDocument();
    expect(screen.getByText('75/100')).toBeInTheDocument();

    expect(screen.getByText('IMDb')).toBeInTheDocument();
    expect(screen.getByText('8.5/10')).toBeInTheDocument();
    expect(screen.getByText('(10.000 votos)')).toBeInTheDocument();
  });

  it('renders awards section', () => {
    render(<MovieDetailsPresentation movie={mockMovie} loading={false} />);

    expect(screen.getByText('Prêmios')).toBeInTheDocument();
    expect(screen.getByText('Test Award Winner')).toBeInTheDocument();
  });

  it('renders commercial information section', () => {
    render(<MovieDetailsPresentation movie={mockMovie} loading={false} />);

    expect(screen.getByText('Informações Comerciais')).toBeInTheDocument();
    expect(screen.getByText('Bilheteria')).toBeInTheDocument();
    expect(screen.getByText('US$ 100.000.000')).toBeInTheDocument();
    expect(screen.getByText('Produção')).toBeInTheDocument();
    expect(screen.getByText('Test Studio')).toBeInTheDocument();

    const websiteLink = screen.getByText('https://test-movie.com');
    expect(websiteLink).toBeInTheDocument();
    expect(websiteLink).toHaveAttribute('href', 'https://test-movie.com');
    expect(websiteLink).toHaveAttribute('target', '_blank');
  });

  it('handles N/A values correctly', () => {
    const movieWithNA: MovieDetails = {
      ...mockMovie,
      Plot: 'N/A',
      Director: 'N/A',
      Writer: 'N/A',
      Actors: 'N/A',
      Released: 'N/A',
      Country: 'N/A',
      Language: 'N/A',
      Awards: 'N/A',
      BoxOffice: 'N/A',
      Production: 'N/A',
      Website: 'N/A',
      DVD: 'N/A',
      imdbRating: 'N/A',
      imdbVotes: 'N/A',
      Poster: 'N/A',
    };

    render(<MovieDetailsPresentation movie={movieWithNA} loading={false} />);

    expect(screen.getByText('Sinopse não disponível.')).toBeInTheDocument();
    expect(screen.getAllByText('Não informado')).toHaveLength(6);
    expect(screen.queryByText('Prêmios')).not.toBeInTheDocument();
    expect(screen.queryByText('IMDb')).not.toBeInTheDocument();

    const poster = screen.getByTestId('movie-poster');
    expect(poster).toHaveAttribute('src', '/placeholder-movie.svg');
  });

  it('handles movie without ratings', () => {
    const movieWithoutRatings: MovieDetails = {
      ...mockMovie,
      Ratings: [],
      imdbRating: 'N/A',
    };

    render(<MovieDetailsPresentation movie={movieWithoutRatings} loading={false} />);

    expect(screen.queryByText('Avaliações')).not.toBeInTheDocument();
  });

  it('handles poster image error', () => {
    render(<MovieDetailsPresentation movie={mockMovie} loading={false} />);

    const poster = screen.getByTestId('movie-poster');
    fireEvent.error(poster);
    
    expect(poster).toHaveAttribute('src', '/placeholder-movie.svg');
  });

  it('renders navigation links correctly', () => {
    render(<MovieDetailsPresentation movie={mockMovie} loading={false} />);

    const backLink = screen.getByText('Voltar');
    expect(backLink).toBeInTheDocument();
    expect(backLink.closest('a')).toHaveAttribute('href', '/');

    expect(screen.getByTestId('scroll-to-top')).toBeInTheDocument();
  });

  it('formats dates correctly', () => {
    render(<MovieDetailsPresentation movie={mockMovie} loading={false} />);

    expect(screen.getByText('1 de janeiro de 2024')).toBeInTheDocument();
  });

  it('splits genres correctly', () => {
    const movieWithManyGenres: MovieDetails = {
      ...mockMovie,
      Genre: 'Action, Adventure, Drama, Thriller',
    };

    render(<MovieDetailsPresentation movie={movieWithManyGenres} loading={false} />);

    expect(screen.getByText('Action')).toBeInTheDocument();
    expect(screen.getByText('Adventure')).toBeInTheDocument();
    expect(screen.getByText('Drama')).toBeInTheDocument();
    expect(screen.getByText('Thriller')).toBeInTheDocument();
  });
});
