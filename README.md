# @company/feature-name

Reusable React Native feature package for a calculator-style flow.

## Purpose

This package extracts the feature UI, form state, and presentation logic from the host application while keeping app-specific concerns outside the package.

The host app controls:

- coin selection UX
- API implementations
- navigation integration
- localization strings

## Install

```bash
yarn add @company/feature-name
```

The package expects the host app to already provide the runtime peers listed in `package.json`.

## Configuration

The package is driven by a `FeatureConfig` object:

- `copy` provides all user-facing strings
- `services.fetchCoins` loads available coin options
- `services.calculate` executes the calculation request
- `services.pickCoin` is optional and lets the host provide its own selector or modal flow

## Example

```tsx
import React from 'react';
import axios from 'axios';
import { FeatureNavigator, FeatureScreen, FeatureConfig } from '@company/feature-name';

const featureConfig: FeatureConfig = {
  copy: {
    title: 'Miles calculator',
    description: 'Estimate the miles for a selected currency and amount.',
    coinLabel: 'Coin',
    amountLabel: 'Amount',
    discountLabel: 'Discount',
    storeLabel: 'Store',
    resultLabel: 'Result',
    calculateLabel: 'Calculate',
    retryLabel: 'Calculate again',
    selectCoinLabel: 'Select coin',
  },
  services: {
    fetchCoins: async () => [{ id: 'USD', name: 'USD' }],
    calculate: async (request) => {
      const response = await axios.post('/calculate', request);
      return response.data;
    },
    pickCoin: async ({ options }) => options[0] ?? null,
  },
};

export const FeatureRoute = () => <FeatureNavigator config={featureConfig} />;
```

If you already have your own navigator, you can render `FeatureScreen` directly and register it wherever you want.

## Notes

- The package does not create its own `QueryClient`.
- The package does not depend on host Redux stores, Firebase config, or app-local files.
- Keep API endpoints and navigation callbacks in the consuming app.