# Delicious Eats – Restaurant Menu App

[![Tests](https://github.com/mmanesyan/menu-app/actions/workflows/tests.yml/badge.svg)](https://github.com/mmanesyan/menu-app/actions/workflows/tests.yml)

A restaurant menu and ordering app built with **React 19**. Guests browse the menu by category, build an order, change quantities and place it for their table.

**Live demo:** https://mmanesyan.github.io/menu-app

## Features

- Menu grouped into **Starters, Main Course, Desserts and Drinks**, with anchor navigation in the header
- **Add to Order** on every dish; a floating *View Order (n items)* button keeps a live item count
- Order summary with **+ / −** quantity controls and a running total
- Checkout form (guest name and table number) with a confirmation screen
- Reusable, separately styled components: `Header`, `MenuList`, `MenuItem`, `OrderSummary`, `Footer`

## Tech stack

React 19 · JavaScript (ES6+) · CSS · Create React App · Jest + React Testing Library · GitHub Actions

## Getting started

```bash
npm ci
npm start        # http://localhost:3000
```

## Tests

```bash
npm test -- --watchAll=false
```

The tests in `src/App.test.js` cover rendering the menu, adding items, updating the item count and total, removing items, and placing an order. They run on every push and pull request in GitHub Actions.

## Project structure

```text
src/
  App.js                 # Page layout
  components/
    Header.js            # Title and category navigation
    MenuList.js          # Menu data, order state and totals
    MenuItem.js          # A single dish card
    OrderSummary.js      # Order list, quantities and checkout form
    Footer.js
public/images/           # Dish photos
```

## License

[MIT](LICENSE)
