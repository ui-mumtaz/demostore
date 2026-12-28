import type { Preview } from '@storybook/angular-vite';
import '../src/styles.css';

const preview: Preview = {
  parameters: { a11y: { test: 'error' } },
};
export default preview;
