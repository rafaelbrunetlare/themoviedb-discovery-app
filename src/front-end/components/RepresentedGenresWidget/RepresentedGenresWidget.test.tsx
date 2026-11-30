// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import RepresentedGenresWidget from './RepresentedGenresWidget';

afterEach(cleanup);

describe('RepresentedGenresWidget', () => {
  it('displays the catalog diversity label and provided genre count', () => {
    // Arrange and act: render the nominal distinct-genre count.
    render(<RepresentedGenresWidget status="success" genreCount={19} />);

    // Assert: both labels, the value, and its unit are visible.
    expect(
      screen.getByRole('heading', { name: 'Genres représentés' }),
    ).toBeTruthy();
    expect(screen.getByText('Diversité du catalogue')).toBeTruthy();
    expect(screen.getByText('19', { exact: true })).toBeTruthy();
    expect(screen.getByText('genres', { exact: true })).toBeTruthy();
  });

  it('displays a known zero distinctly from an unknown count', () => {
    // Arrange and act: render a valid catalog with no represented genres.
    render(<RepresentedGenresWidget status="success" genreCount={0} />);

    // Assert: zero is displayed as a numeric count with its unit.
    expect(screen.getByText('0', { exact: true })).toBeTruthy();
    expect(screen.getByText('genres', { exact: true })).toBeTruthy();
    expect(screen.queryByText('Donnée inconnue')).toBeNull();
  });

  it('marks a missing genre count as unknown rather than zero', () => {
    // Arrange and act: render a result whose distinct count is unavailable.
    render(<RepresentedGenresWidget status="success" genreCount={null} />);

    // Assert: the value is explicitly unknown and is not shown as zero.
    expect(screen.getByText('Donnée inconnue')).toBeTruthy();
    expect(screen.queryByText('0', { exact: true })).toBeNull();
    expect(screen.queryByText('genres', { exact: true })).toBeNull();
  });

  it('shows an accessible loading state', () => {
    // Arrange and act: render the widget while genre diversity is loading.
    render(<RepresentedGenresWidget status="loading" />);

    // Assert: loading is announced and the widget is marked busy.
    expect(screen.getByRole('status').textContent).toBe(
      'Chargement des genres…',
    );
    expect(
      screen
        .getByRole('region', { name: 'Genres représentés' })
        .getAttribute('aria-busy'),
    ).toBe('true');
  });

  it('shows an accessible error state', () => {
    // Arrange and act: render the widget after its data request fails.
    render(<RepresentedGenresWidget status="error" />);

    // Assert: the error is announced without inventing a count.
    expect(screen.getByRole('alert').textContent).toBe(
      'Le nombre de genres est indisponible.',
    );
    expect(screen.queryByText('0', { exact: true })).toBeNull();
  });
});
