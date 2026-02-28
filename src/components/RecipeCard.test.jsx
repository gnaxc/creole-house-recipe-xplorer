import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RecipeCard from './RecipeCard.jsx';

test('renders recipe title', () => {
  render(
    <MemoryRouter>
      <RecipeCard id="123" title="Jambalaya" image="https://example.com/x.jpg" />
    </MemoryRouter>
  );

  expect(screen.getByText('Jambalaya')).toBeInTheDocument();
});
