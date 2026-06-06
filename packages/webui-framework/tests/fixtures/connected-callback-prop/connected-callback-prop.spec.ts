// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { expect, test } from '@playwright/test';

test.describe('connected-callback-prop fixture', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/connected-callback-prop/fixture.html');
  });

  test('child connectedCallback assignment survives parent property binding', async ({ page }) => {
    await page.evaluate(() => {
      const mount = document.querySelector('#mount');
      const host = document.createElement('my-parent');
      mount?.appendChild(host);
    });

    await page.waitForFunction(() => {
      const child = document.querySelector('#mount my-parent my-child');
      return child && (child as any).$ready === true && child.textContent?.includes('set-by-child');
    }, null, { timeout: 2000 });

    const childText = await page.locator('#mount my-parent my-child').textContent();
    expect(childText?.trim()).toBe('child.value = "set-by-child"');
  });
});
