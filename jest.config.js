/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",      // use Node.js test environment
  verbose: true,                // show detailed test results
  collectCoverage: true,        // enable code coverage reports
  collectCoverageFrom: [
    "**/*.js",                  // include all JS files
    "!**/node_modules/**",      // exclude node_modules
    "!jest.config.js"           // exclude this config file
  ],
  coverageDirectory: "coverage", // output folder for coverage report
  testMatch: [
    "**/__tests__/**/*.test.js", // matches files in __tests__/ folder
    "**/?(*.)+(spec|test).js"    // also matches *.spec.js and *.test.js
  ]
};

/**Recommended Project Structure */
// Project/
// ├── linked-list.js          // LinkedList class
// ├── __tests__/
// │   └── linked-list.test.js // Jest test file
// ├── jest.config.js
// ├── package.json
// └── node_modules/
