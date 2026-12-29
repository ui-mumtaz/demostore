import type { Meta, StoryObj } from '@storybook/angular-vite';
import { StockBadge } from './stock-badge';

const meta: Meta<StockBadge> = { title: 'UI/Stock badge', component: StockBadge };
export default meta;
type Story = StoryObj<StockBadge>;

export const Enough: Story = { args: { stock: 25 } };
export const OnlyAFew: Story = { args: { stock: 3 } };
export const OutOfStock: Story = { args: { stock: 0 } };
