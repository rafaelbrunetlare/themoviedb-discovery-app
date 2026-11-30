// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import DominantGenreWidget from './DominantGenreWidget';

afterEach(cleanup);

describe('DominantGenreWidget', () => {
  it('displays the provided dominant genre and its movie count', () => {
    // Arrange and act: render the nominal dominant-genre result.
    render(
      <DominantGenreWidget
        status="success"
        genreName="Drame"
        movieCount={322}
      />,
    );

    // Assert: the label, genre name, count, and unit are visible.
    expect(
      screen.getByRole('heading', { name: 'Genre dominant' }),
    ).toBeTruthy();
    expect(screen.getByText('Drame')).toBeTruthy();
    expect(screen.getByText('322', { exact: true })).toBeTruthy();
    expect(screen.getByText('films', { exact: true })).toBeTruthy();
  });

  it('keeps long genre names readable', () => {
    // Arrange and act: render a long genre name without truncating it.
    render(
      <DominantGenreWidget
        status="success"
        genreName="Science-fiction et aventures intergalactiques"
        movieCount={12}
      />,
    );

    // Assert: the full genre name remains present in the rendered content.
    expect(
      screen.getByText('Science-fiction et aventures intergalactiques'),
    ).toBeTruthy();
  });

  it('shows an accessible loading state', () => {
    // Arrange and act: render the widget while the genre aggregate loads.
    render(<DominantGenreWidget status="loading" />);

    // Assert: loading is announced and the widget is marked busy.
    expect(screen.getByRole('status').textContent).toBe(
      'Chargement du genre dominant…',
    );
    expect(
      screen
        .getByRole('region', { name: 'Genre dominant' })
        .getAttribute('aria-busy'),
    ).toBe('true');
  });

  it('shows an empty state when no genre is known', () => {
    // Arrange and act: render the widget without a known genre.
    render(<DominantGenreWidget status="empty" />);

    // Assert: the empty state is announced without inventing a genre or count.
    expect(screen.getByRole('status').textContent).toBe('Aucun genre connu.');
    expect(screen.queryByText('0', { exact: true })).toBeNull();
    expect(screen.queryByText('films', { exact: true })).toBeNull();
  });

  it('shows an accessible error state', () => {
    // Arrange and act: render the widget after the genre request fails.
    render(<DominantGenreWidget status="error" />);

    // Assert: the error is announced without fabricating a result.
    expect(screen.getByRole('alert').textContent).toBe(
      'Le genre dominant est indisponible.',
    );
    expect(screen.queryByText('films', { exact: true })).toBeNull();
  });
});
