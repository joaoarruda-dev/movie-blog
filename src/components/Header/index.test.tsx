import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { Header } from './index';

describe('Header', () => {
  it('should render the logo image with correct alt text', () => {
    render(<Header />);
    const logo = screen.getByAltText('Movie Blog Logo');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('width', '60');
    expect(logo).toHaveAttribute('height', '60');
  });

  it('should display the project title', () => {
    render(<Header />);
    expect(screen.getByText('Movie Blog Project')).toBeInTheDocument();
  });
});