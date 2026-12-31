/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-themes', 'storybook-dark-mode', '@storybook/addon-designs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  staticDirs: ['../public'],
  managerHead: (head) =>
    head.replace(/<title>[^<]*<\/title>/, '<title>Sarah Tran Design System</title>'),
};
export default config;
