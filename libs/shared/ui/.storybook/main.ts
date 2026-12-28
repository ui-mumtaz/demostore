import { resolve } from 'node:path';
import type { StorybookConfig } from '@storybook/angular-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.ts'],
  addons: ['@storybook/addon-a11y'],
  framework: {
    name: '@storybook/angular-vite',
    // Without this path, Storybook does not understand signal inputs.
    options: { tsconfig: resolve(import.meta.dirname, '../tsconfig.json') },
  },
};
export default config;
