import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { Button } from './button';
import { Card } from './card';

const meta: Meta<Card> = {
  title: 'UI/Card',
  component: Card,
  decorators: [moduleMetadata({ imports: [Button] })],
};
export default meta;
type Story = StoryObj<Card>;

export const Normal: Story = {
  render: () => ({
    template:
      '<app-card><h2>Ceramic Mug</h2><p>$10.00</p><button appButton>Add to cart</button></app-card>',
  }),
};
export const LongText: Story = {
  render: () => ({
    template:
      '<app-card style="max-width: 220px"><h2>Ceramic Mug with a very long name that needs three lines</h2><p>$10.00</p><button appButton>Add to cart</button></app-card>',
  }),
};
