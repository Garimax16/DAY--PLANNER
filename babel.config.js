module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        extensions: ['.ts', '.tsx', '.js', '.json'],
        alias: {
          '@modules': './src/modules',
          '@hooks': './src/hooks',
          '@constants': './src/constants',
        },
      },
    ],
    // Reanimated's plugin must always be listed last.
    'react-native-reanimated/plugin',
  ],
};
