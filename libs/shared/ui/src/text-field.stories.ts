import type { Meta, StoryObj } from '@storybook/angular-vite';
import { TextField } from './text-field';

const meta: Meta<TextField> = { title: 'UI/Text field', component: TextField };
export default meta;
type Story = StoryObj<TextField>;

export const Empty: Story = { args: { label: 'Your name' } };
export const Filled: Story = { args: { label: 'Your name', value: 'Sara Demo' } };
export const WithError: Story = { args: { label: 'Your name', error: 'Please enter your name.' } };
export const LongText: Story = { args: { label: 'Your review', lines: 4 } };
