import type { Meta, StoryObj } from '@storybook/react-vite';
import DominantGenreWidget from './DominantGenreWidget';

const meta = {
  title: 'Widgets/Genre dominant',
  component: DominantGenreWidget,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof DominantGenreWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Nominal: Story = {
  args: {
    status: 'success',
    genreName: 'Drame',
    movieCount: 322,
  },
};

export const NomLong: Story = {
  args: {
    status: 'success',
    genreName: 'Science-fiction et aventures intergalactiques',
    movieCount: 12,
  },
};

export const Chargement: Story = {
  args: {
    status: 'loading',
  },
};

export const AucunGenreConnu: Story = {
  args: {
    status: 'empty',
  },
};

export const Erreur: Story = {
  args: {
    status: 'error',
  },
};
