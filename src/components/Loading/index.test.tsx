import { render, screen } from '@testing-library/react';
import { Loading } from './index';

describe('Loading', () => {
  const defaultProps = {
    title: 'Carregando...',
    subtitle: 'Por favor, aguarde'
  };

  it('should render loading component with title and subtitle', () => {
    render(<Loading {...defaultProps} />);

    // Verificar o título como heading
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Carregando...');
    expect(screen.getByText('Por favor, aguarde')).toBeInTheDocument();
  });

  it('should have proper accessibility attributes', () => {
    render(<Loading {...defaultProps} />);

    const loadingContainer = screen.getByRole('status');
    expect(loadingContainer).toHaveAttribute('aria-label', 'Carregando...');
    expect(loadingContainer).toHaveAttribute('data-testid', 'loading-spinner');
  });

  it('should have screen reader text', () => {
    render(<Loading {...defaultProps} />);

    const container = screen.getByRole('status');
    const srText = container.querySelector('.sr-only');
    expect(srText).toBeInTheDocument();
    expect(srText).toHaveTextContent('Carregando...');
    expect(srText).toHaveClass('sr-only');
  });

  it('should render with custom title and subtitle', () => {
    const customProps = {
      title: 'Processando dados...',
      subtitle: 'Isso pode levar alguns momentos'
    };

    render(<Loading {...customProps} />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Processando dados...');
    expect(screen.getByText('Isso pode levar alguns momentos')).toBeInTheDocument();
  });

  it('should have proper CSS classes for styling', () => {
    render(<Loading {...defaultProps} />);

    const container = screen.getByRole('status');
    expect(container).toHaveClass(
      'min-h-screen',
      'bg-gradient-to-br',
      'from-blue-50',
      'to-indigo-100',
      'flex',
      'flex-col',
      'justify-center',
      'items-center',
      'px-4'
    );
  });

  it('should render spinning animation elements', () => {
    render(<Loading {...defaultProps} />);

    const container = screen.getByRole('status');
    
    // Verificar se existem elementos com classes de animação
    const spinElements = container.querySelectorAll('.animate-spin');
    expect(spinElements).toHaveLength(1);

    const bounceElements = container.querySelectorAll('.animate-bounce');
    expect(bounceElements).toHaveLength(3);
  });

  it('should render bouncing dots with staggered animation delays', () => {
    render(<Loading {...defaultProps} />);

    const container = screen.getByRole('status');
    const bounceElements = container.querySelectorAll('.animate-bounce');
    
    expect(bounceElements).toHaveLength(3);
    
    // Verificar delays de animação
    expect(bounceElements[0]).not.toHaveAttribute('style');
    expect(bounceElements[1]).toHaveStyle('animation-delay: 0.1s');
    expect(bounceElements[2]).toHaveStyle('animation-delay: 0.2s');
  });


  it('should match snapshot', () => {
    const { container } = render(<Loading {...defaultProps} />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
