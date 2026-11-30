import type { Meta, StoryObj } from '@storybook/react-vite';
import BestRatedGenreWidget from './BestRatedGenreWidget';

const meta = {
  title: 'Widgets/Meilleure note par genre',
  component: BestRatedGenreWidget,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof BestRatedGenreWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Nominale: Story = {
  args: {
    kind: 'simple',
    status: 'success',
    genreName: 'Animation',
    averageRating: 7.41,
  },
};

export const GenreSansNote: Story = {
  args: {
    kind: 'simple',
    status: 'empty',
  },
};

export const NomLong: Story = {
  args: {
    kind: 'simple',
    status: 'success',
    genreName: 'Animation et aventures fantastiques',
    averageRating: 7.41,
  },
};

export const Chargement: Story = {
  args: {
    kind: 'simple',
    status: 'loading',
  },
};

export const Erreur: Story = {
  args: {
    kind: 'simple',
    status: 'error',
  },
};
