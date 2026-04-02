# Playwright Project

A web automation and testing project using Playwright for e-commerce and general web testing.

## Features

- Automated login and cart addition test for Rahul Shetty Academy practice site
- Basic Playwright example tests
- Multi-browser support (Chromium, Firefox, WebKit)
- Mobile testing capabilities

## Installation

Install dependencies:

```bash
npm install
```

## Running Tests

Run all tests:

```bash
npm test
```

Run tests in UI mode:

```bash
npm run test:ui
```

Run tests in headed mode (with browser window visible):

```bash
npm run test:headed
```

Debug tests:

```bash
npm run test:debug
```

Generate test code by recording user interactions:

```bash
npm run codegen
```

## Test Descriptions

- `login-and-cart.spec.ts`: Tests login to Rahul Shetty Academy, adds a product to cart, and verifies it's in the cart.
- `example.spec.ts`: Basic Playwright tests for the official Playwright site.

## Project Structure

- `tests/` - Contains test files
- `playwright.config.ts` - Playwright configuration file
- `package.json` - Project dependencies and scripts
- `.gitignore` - Git ignore rules

## Configuration

Edit `playwright.config.ts` to:
- Change test directory
- Configure different browsers
- Set up test reporters
- Configure baseURL and other options

## Documentation

For more information, visit [Playwright Documentation](https://playwright.dev).