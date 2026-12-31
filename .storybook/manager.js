import { addons } from 'storybook/manager-api';
import { lightTheme } from './theme.js';

// Initial manager theme; storybook-dark-mode swaps light/dark from
// parameters.darkMode in preview.jsx.
addons.setConfig({ theme: lightTheme });
