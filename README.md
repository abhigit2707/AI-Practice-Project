# Playwright Test Project

A JavaScript-based test automation project using Playwright.

## Setup

### Prerequisites
- Node.js 16 or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in specific browser
```bash
npm run test:chrome      # Chromium only
npm run test:firefox     # Firefox only
npm run test:webkit      # Safari only
```

### View test report
```bash
npm run report
```

## Generating Tests

Use Playwright's code generator to create tests interactively:
```bash
npm run codegen https://example.com
```

This opens a browser and records your interactions as test code.

## Project Structure

```
├── tests/
│   └── example.spec.js       # Sample test file
├── playwright.config.js      # Playwright configuration
├── package.json              # Project dependencies
└── README.md                 # This file
```

## Configuration

Edit `playwright.config.js` to:
- Change test directory
- Add/remove browsers (Chromium, Firefox, WebKit)
- Configure timeouts and retries
- Add mobile device testing
- Configure web server to start before tests

## Documentation

For more information, visit [Playwright Documentation](https://playwright.dev/docs/intro)
