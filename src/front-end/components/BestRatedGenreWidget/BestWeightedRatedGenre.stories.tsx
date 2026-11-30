import type { Meta, StoryObj } from '@storybook/react-vite';
import BestRatedGenreWidget from './BestRatedGenreWidget';

const meta = {
  title: 'Widgets/Meilleure note pondérée par genre',
  component: BestRatedGenreWidget,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof BestRatedGenreWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Nominale: Story = {
  args: {
    kind: 'weighted',
    status: 'success',
    genreName: 'Animation',
    averageRating: 7.68,
  },
};

export const GenreSansNote: Story = {
  args: {
    kind: 'weighted',
    status: 'empty',
  },
};

export const Chargement: Story = {
  args: {
    kind: 'weighted',
    status: 'loading',
  },
};

export const Erreur: Story = {
  args: {
    kind: 'weighted',
    status: 'error',
  },
};
