// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import MoviesDashboardPage from './MoviesDashboardPage';

afterEach(cleanup);

describe('MoviesDashboardPage', () => {
  it('renders every dashboard widget with an honest unavailable state', () => {
    // Arrange and act: render the dashboard with its current data sources disconnected.
    render(<MoviesDashboardPage />);

    // Assert: every widget has a distinct accessible label and no fake metrics.
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Tableau de bord des films',
      }),
    ).toBeTruthy();
    expect(
      screen.getByText(
        'Les widgets sont intégrés. Leurs données agrégées ne sont pas encore connectées.',
      ),
    ).toBeTruthy();

    const widgetTitles = [
      'Films en base',
      'Durée moyenne',
      'Note moyenne',
      'Pays le plus représenté',
      'Film le mieux noté',
      'Film le plus populaire',
      'Film le plus rentable',
      'Film le moins rentable',
      'Genres représentés',
      'Genre dominant',
      'Meilleure note',
      'Meilleure note pondérée',
    ];

    for (const title of widgetTitles) {
      expect(screen.getByRole('heading', { name: title })).toBeTruthy();
    }

    const widgetGrid = screen.getByRole('region', {
      name: 'Indicateurs du catalogue de films',
    });
    expect(widgetGrid.children).toHaveLength(widgetTitles.length);
    expect(screen.getAllByRole('region')).toHaveLength(widgetTitles.length + 1);
    const headingIds = Array.from(document.querySelectorAll('[id]')).map(
      (element) => element.id,
    );
    expect(new Set(headingIds).size).toBe(headingIds.length);
    expect(
      screen.getAllByText(
        'Les données de ce widget ne sont pas encore connectées.',
      ),
    ).toHaveLength(widgetTitles.length);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByText('19', { exact: true })).toBeNull();
    expect(screen.queryByText('322', { exact: true })).toBeNull();
  });
});
