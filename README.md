# SauceDemo Playwright + Allure Automation Assignment

## Application Under Test

https://www.saucedemo.com/

## Objective

This framework automates important functional scenarios for:

- Login functionality
- Add to cart functionality
- Cart validation and remove product flow
- Allure reporting with screenshots, traces, and videos on failure

The project follows Playwright best practices using Page Object Model, reusable test data, environment variables, meaningful assertions, and parallel execution support.

---

## Tech Stack

- Playwright
- TypeScript
- Allure Report
- dotenv
- Page Object Model

---

## Framework Structure

```text
saucedemo-playwright-allure/
│
├── tests/
│   ├── login.spec.ts
│   └── cart.spec.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   └── CartPage.ts
│
├── data/
│   ├── credentials.ts
│   └── products.ts
│
├── utils/
│   └── allureSteps.ts
│
├── playwright.config.ts
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## Setup Instructions

### 1. Clone or unzip the project

```bash
cd saucedemo-playwright-allure
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

### 4. Create environment file

Copy `.env.example` and rename it to `.env`.

```bash
cp .env.example .env
```

For Windows PowerShell:

```powershell
copy .env.example .env
```

---

## Run Test Suite

Run all tests:

```bash
npm test
```

Run smoke tests:

```bash
npm run test:smoke
```

Run regression tests:

```bash
npm run test:regression
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run Playwright UI mode:

```bash
npm run test:ui
```

---

## Allure Report Commands

Run tests first:

```bash
npm test
```

Generate Allure report:

```bash
npm run allure:generate
```

Open Allure report:

```bash
npm run allure:open
```

Or directly serve report:

```bash
npm run allure:serve
```

---

## Test Coverage

### Login Functionality

Covered scenarios:

1. Valid login with standard user
2. Invalid username/password
3. Empty username and password
4. Empty password only
5. Locked out user login
6. Verify error message visibility
7. Verify error close button behavior
8. Verify successful navigation to inventory page

Assertions include:

- Page title
- Page URL
- Successful navigation
- Error message text
- Error message visibility
- Error message disappearing after close

---

### Add to Cart Functionality

Covered scenarios:

1. Add single product to cart
2. Verify cart badge count
3. Navigate to cart page
4. Verify product name
5. Verify product price
6. Remove product from cart
7. Verify cart badge disappears
8. Add multiple products and validate count

---

## Tags Used

- `@smoke`
- `@regression`

Example:

```bash
npm run test:smoke
npm run test:regression
```

---

## Assumptions

- SauceDemo test credentials are publicly available on the login page.
- `standard_user` is used for successful login scenarios.
- `locked_out_user` is used for locked account validation.
- Product names and prices are stable in the demo application.
- Browser storage is not reused so that every test remains independent.

---

## Design Decisions

- Page Object Model is used to keep locators and actions reusable.
- Test data is separated from test logic.
- No hard waits are used.
- Locators are based on stable attributes such as `data-test`.
- Tests are independent and can run in parallel.
- Allure steps are added for better reporting readability.
- Screenshots, videos, and traces are captured on failure.
