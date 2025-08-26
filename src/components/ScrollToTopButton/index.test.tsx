import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ScrollToTopButton } from './index';

const mockScrollTo = jest.fn();
Object.defineProperty(window, 'scrollTo', {
  value: mockScrollTo,
  writable: true,
});

let mockScrollY = 0;
Object.defineProperty(window, 'scrollY', {
  get: () => mockScrollY,
  configurable: true,
});

describe('ScrollToTopButton', () => {
  beforeEach(() => {
    mockScrollTo.mockClear();
    mockScrollY = 0;
  });

  afterEach(() => {
    fireEvent.scroll(window, { target: { scrollY: 0 } });
  });

  it('should not render when scrollY is less than 300px', () => {
    render(<ScrollToTopButton />);
    
    expect(screen.queryByLabelText('Voltar ao topo da página')).not.toBeInTheDocument();
  });

  it('should render when scrollY is greater than 300px', async () => {
    render(<ScrollToTopButton />);
    
    mockScrollY = 400;
    fireEvent.scroll(window);
    
    await waitFor(() => {
      expect(screen.getByLabelText('Voltar ao topo da página')).toBeInTheDocument();
    });
  });

  it('should hide when scrollY goes back below 300px', async () => {
    render(<ScrollToTopButton />);
    
    mockScrollY = 400;
    fireEvent.scroll(window);
    
    await waitFor(() => {
      expect(screen.getByLabelText('Voltar ao topo da página')).toBeInTheDocument();
    });
    
    mockScrollY = 200;
    fireEvent.scroll(window);
    
    await waitFor(() => {
      expect(screen.queryByLabelText('Voltar ao topo da página')).not.toBeInTheDocument();
    });
  });

  it('should call window.scrollTo with smooth behavior when clicked', async () => {
    render(<ScrollToTopButton />);
    
    mockScrollY = 400;
    fireEvent.scroll(window);
    
    await waitFor(() => {
      expect(screen.getByLabelText('Voltar ao topo da página')).toBeInTheDocument();
    });
    
    const button = screen.getByLabelText('Voltar ao topo da página');
    fireEvent.click(button);
    
    expect(mockScrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: 'smooth'
    });
  });

  it('should have proper accessibility attributes', async () => {
    render(<ScrollToTopButton />);
    
    mockScrollY = 400;
    fireEvent.scroll(window);
    
    await waitFor(() => {
      const button = screen.getByLabelText('Voltar ao topo da página');
      expect(button).toBeInTheDocument();
      expect(button).toHaveAttribute('aria-label', 'Voltar ao topo da página');
    });
  });


  it('should clean up scroll event listener on unmount', () => {
    const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
    
    const { unmount } = render(<ScrollToTopButton />);
    
    unmount();
    
    expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    
    removeEventListenerSpy.mockRestore();
  });


});
