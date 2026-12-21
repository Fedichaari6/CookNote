// Babel : transforme le code TS/JSX en JavaScript pour Metro.
// Le plugin module-resolver fait comprendre l'alias "@/" à Metro et à Jest
// (TypeScript le comprend déjà grâce à "paths" dans tsconfig.json).
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@': './src',
        },
      },
    ],
  ],
};
