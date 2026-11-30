// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import BestRatedGenreWidget from './BestRatedGenreWidget';

afterEach(cleanup);

describe('BestRatedGenreWidget', () => {
  it('displays the best simple-rated genre and its two-decimal score', () => {
    // Arrange and act: render the nominal best-simple-rating example.
    render(
      <BestRatedGenreWidget
        kind="simple"
        status="success"
        genreName="Animation"
        averageRating={7.41}
      />,
    );

    // Assert: genre, formatted score, scale, and simple-average method are clear.
    expect(
      screen.getByRole('heading', { name: 'Meilleure note' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Animation' }),
    ).toBeTruthy();
    expect(screen.getByText('7,41', { exact: true })).toBeTruthy();
    expect(screen.getByText('/ 10', { exact: true })).toBeTruthy();
    expect(screen.getByText('Moyenne simple')).toBeTruthy();
  });

  it('distinguishes the weighted rating and displays its supplied value', () => {
    // Arrange and act: render the nominal weighted-rating example.
    render(
      <BestRatedGenreWidget
        kind="weighted"
        status="success"
        genreName="Animation"
        averageRating={7.68}
      />,
    );

    // Assert: the weighted title and label do not imply a simple average.
    expect(
      screen.getByRole('heading', { name: 'Meilleure note pondérée' }),
    ).toBeTruthy();
    expect(screen.getByText('7,68', { exact: true })).toBeTruthy();
    expect(screen.getByText('Note pondérée')).toBeTruthy();
    expect(screen.queryByText('Moyenne simple')).toBeNull();
  });

  it('keeps long genre names readable', () => {
    // Arrange and act: render a long genre name.
    render(
      <BestRatedGenreWidget
        kind="simple"
        status="success"
        genreName="Animation et aventures fantastiques"
        averageRating={7.41}
      />,
    );

    // Assert: the full genre name is rendered.
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'Animation et aventures fantastiques',
      }),
    ).toBeTruthy();
  });

  it('shows no-rated-genre state without displaying a zero score', () => {
    // Arrange and act: render when no genre has valid ratings.
    render(<BestRatedGenreWidget kind="simple" status="empty" />);

    // Assert: the empty state is announced without inventing a rating.
    expect(screen.getByRole('status').textContent).toBe(
      'Aucun genre avec des notes valides.',
    );
    expect(screen.queryByText('0,00', { exact: true })).toBeNull();
    expect(screen.queryByText('/ 10', { exact: true })).toBeNull();
  });

  it('shows an accessible loading state', () => {
    // Arrange and act: render while the weighted genre average loads.
    render(<BestRatedGenreWidget kind="weighted" status="loading" />);

    // Assert: loading is announced and the widget is marked busy.
    expect(screen.getByRole('status').textContent).toBe(
      'Chargement de la meilleure note…',
    );
    expect(
      screen
        .getByRole('region', { name: 'Meilleure note pondérée' })
        .getAttribute('aria-busy'),
    ).toBe('true');
  });

  it('shows an accessible error state', () => {
    // Arrange and act: render after the genre rating request fails.
    render(<BestRatedGenreWidget kind="simple" status="error" />);

    // Assert: the error is exposed without fabricating a score.
    expect(screen.getByRole('alert').textContent).toBe(
      'La meilleure note par genre est indisponible.',
    );
    expect(screen.queryByText('/ 10', { exact: true })).toBeNull();
  });
});
