# Playwright login, search & cart tests

Target: https://www.saucedemo.com

## Run
```
npm ci && npx playwright install chromium
npm test                          # all projects
npx playwright test --project=chrome --headed
npm run report
```

## Structure
- `pages/` – page objects (locators + actions, no assertions)
- `fixtures/` – custom `test` with `loginPage`, `inventoryPage`, `authenticatedInventory`
- `config/env.js` – test data; override with `APP_USER`, `APP_PASS`, `SEARCH_TITLE`, `BASE_URL`
- `tests/auth.setup.js` – logs in once, saves session to `playwright/.auth/user.json`
- `tests/*.spec.js` – tests; login tests opt out of the saved session
