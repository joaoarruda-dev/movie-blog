import { render, screen, fireEvent } from '@testing-library/react';
import { HomePresentation } from './index';
import { Post } from '@/types/post';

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

describe('HomePresentation', () => {
  const mockPosts: Post[] = [
    {
      id: '1',
      title: 'Teste Filme 1',
      content: 'Conteúdo sobre o filme 1',
      slug: 'teste-filme-1',
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    },
    {
      id: '2',
      title: 'Teste Filme 2',
      content: 'Conteúdo sobre o filme 2',
      slug: 'teste-filme-2',
      createdAt: '2024-01-02',
      updatedAt: '2024-01-02',
    },
  ];

  it('renders loading state', () => {
    render(<HomePresentation posts={[]} loading={true} />);

    expect(screen.getByTestId('loading')).toBeInTheDocument();
    expect(screen.getByTestId('loading-title')).toHaveTextContent('Carregando posts...');
    expect(screen.getByTestId('loading-subtitle')).toHaveTextContent('Buscando posts sobre filmes');
  });

  it('renders error state with retry button', () => {
    const mockRefetch = jest.fn();
    render(
      <HomePresentation 
        posts={[]} 
        loading={false} 
        error="Erro ao carregar posts" 
        refetch={mockRefetch}
      />
    );

    expect(screen.getByText('Erro ao carregar posts')).toBeInTheDocument();
    
    const retryButton = screen.getByText('Tentar novamente');
    expect(retryButton).toBeInTheDocument();
    
    fireEvent.click(retryButton);
    expect(mockRefetch).toHaveBeenCalledTimes(1);
  });

  it('renders posts list successfully', () => {
    render(<HomePresentation posts={mockPosts} loading={false} />);

    expect(screen.getByText('Posts sobre Filmes')).toBeInTheDocument();
    expect(screen.getByLabelText('Lista de posts sobre filmes')).toBeInTheDocument();

    mockPosts.forEach((post) => {
      expect(screen.getByText(post.title)).toBeInTheDocument();
      expect(screen.getByText(post.content)).toBeInTheDocument();
      
      const link = screen.getByLabelText(`Ler mais sobre ${post.title}`);
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', `/movie/${post.slug.replace(/\s+/g, '-').toLowerCase()}`);
    });

    expect(screen.getByTestId('scroll-to-top')).toBeInTheDocument();
  });

  it('renders empty state when no posts', () => {
    render(<HomePresentation posts={[]} loading={false} />);

    expect(screen.getByText('Posts sobre Filmes')).toBeInTheDocument();
    expect(screen.getByLabelText('Lista de posts sobre filmes')).toBeInTheDocument();
    expect(screen.getByTestId('scroll-to-top')).toBeInTheDocument();
  });

  it('handles posts with special characters in slug', () => {
    const specialPost: Post = {
      id: '3',
      title: 'Filme Especial',
      content: 'Conteúdo especial',
      slug: 'Filme Com Espaços',
      createdAt: '2024-01-03',
      updatedAt: '2024-01-03',
    };

    render(<HomePresentation posts={[specialPost]} loading={false} />);

    const link = screen.getByLabelText(`Ler mais sobre ${specialPost.title}`);
    expect(link).toHaveAttribute('href', '/movie/filme-com-espaços');
  });

  it('has proper accessibility attributes', () => {
    render(<HomePresentation posts={mockPosts} loading={false} />);

    const articles = screen.getAllByRole('article');
    expect(articles).toHaveLength(mockPosts.length);

    articles.forEach((article, index) => {
      expect(article).toHaveAttribute('aria-labelledby', `post-title-${index}`);
    });

    const links = screen.getAllByRole('link');
    links.forEach(link => {
      expect(link).toHaveAttribute('aria-label');
    });
  });
});
