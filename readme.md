# UnitTestingReactTemplate

This project provides a template for unit testing React applications. It demonstrates best practices for organizing tests, writing testable components, and integrating popular testing libraries.

## Project Structure

```
/src
    /components      # React components
    /__tests__       # Unit tests for components
    /utils           # Utility functions
    /App.js          # Main app component
    /index.js        # Entry point
/jest.config.js    # Jest configuration
/package.json      # Project dependencies and scripts
```

## Project Flow

1. **Component Development**

   - Write React components in the `/src/components` directory.
   - Ensure components are modular and testable.

2. **Writing Tests**

   - Create test files in `/src/__tests__` or alongside components.
   - Use [Jest](https://jestjs.io/) as the test runner and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for rendering components and simulating user interactions.

3. **Running Tests**

   - Use `npm test` or `yarn test` to run all unit tests.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the test suite:
   ```bash
   npm test
   ```
