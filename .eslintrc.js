module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: [
    'react-app',
    'airbnb',
  ],
"rules": {
  'react/jsx-filename-extension': 'off',
  'react/state-in-constructor': 0,
  "semi": "off",
  "indent": "off",
  "react/prefer-stateless-function": "off",
  "jsx-quotes": "off",
  "space-before-blocks": "off",
  'no-trailing-spaces': 'off',
  "lines-between-class-members": "off",
  'no-unused-vars': 'off'
  }
};
