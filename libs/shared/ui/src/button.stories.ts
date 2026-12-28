import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Button } from './button';

const meta: Meta<Button> = {
  title: 'UI/Button',
  component: Button,
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'secondary'] } },
  render: (args) => ({
    props: args,
    template: '<button appButton [variant]="variant">Add to cart</button>',
  }),
};
export default meta;
type Story = StoryObj<Button>;

export const Primary: Story = { args: { variant: 'primary' } };
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Disabled: Story = {
  render: () => ({ template: '<button appButton disabled>Add to cart</button>' }),
};
export const OnlyAnIcon: Story = {
  render: () => ({
    template:
      '<button appButton aria-label="Remove Ceramic Mug"><span aria-hidden="true">✕</span></button>',
  }),
};
