# E2E Test-Writing Rules

- Fowler-style Page Object: `expect()` assertions are made at the spec level, while locators live inside page objects.
- Preconditions should be set up only via fixtures and API — not by interacting with the UI.
- Always fetch elements by `data-testid`. If one isn't available, add one in the app, but ASK the user first.
