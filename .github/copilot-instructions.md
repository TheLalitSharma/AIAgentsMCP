# Playwright Project Setup Instructions

## Overview
This Playwright project is set up for web automation and browser testing with support for Chromium, Firefox, and WebKit browsers.

## Progress Tracking
- [x] Create copilot-instructions.md file
- [x] Scaffold the project
- [x] Install dependencies
- [x] Verify installation
- [x] Create VS Code tasks
- [x] Setup complete

## Project Structure

- `tests/` - Contains test files (*.spec.ts or *.test.ts)
- `playwright.config.ts` - Playwright configuration file
- `package.json` - Project dependencies and scripts
- `.gitignore` - Git ignore rules
- `README.md` - Project documentation

## Available Commands

1. **Run all tests**
   ```bash
   npm test
   ```

2. **Interactive UI mode**
   ```bash
   npm run test:ui
   ```

3. **Show browser while running**
   ```bash
   npm run test:headed
   ```

4. **Debug tests**
   ```bash
   npm run test:debug
   ```

5. **Generate test code**
   ```bash
   npm run codegen
   ```

## Getting Started

1. Create new test files in the `tests/` directory
2. Edit `playwright.config.ts` to customize settings
3. Set `webServer` option to point to your application if needed
4. Run tests using npm scripts above

## Browser Support

The project is configured to run tests on:
- Chromium (Desktop Chrome)
- Firefox (Desktop Firefox)
- WebKit (Desktop Safari)
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

Modify `playwright.config.ts` to enable/disable specific browsers.

## Documentation

For more information, visit [Playwright Documentation](https://playwright.dev).