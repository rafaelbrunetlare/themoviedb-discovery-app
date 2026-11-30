import type { Meta, StoryObj } from '@storybook/react-vite';
import RepresentedGenresWidget from './RepresentedGenresWidget';

const meta = {
  title: 'Widgets/Genres représentés',
  component: RepresentedGenresWidget,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof RepresentedGenresWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Nominal: Story = {
  args: {
    status: 'success',
    genreCount: 19,
  },
};

export const AucunGenre: Story = {
  args: {
    status: 'success',
    genreCount: 0,
  },
};

export const ValeurInconnue: Story = {
  args: {
    status: 'success',
    genreCount: null,
  },
};

export const Chargement: Story = {
  args: {
    status: 'loading',
  },
};

export const Erreur: Story = {
  args: {
    status: 'error',
  },
};
