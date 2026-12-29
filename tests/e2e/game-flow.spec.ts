import { expect, test } from '@playwright/test';

const DETERMINISTIC_RNG_SCRIPT = `
  (() => {
    let seed = 42;
    Math.random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 0x100000000;
    };
  })();
`;

async function solveCurrentQuestion(page: import('@playwright/test').Page) {
  const options = page.locator('[data-testid^="card-option-"]');
  const count = await options.count();

  for (let i = 0; i < count; i += 1) {
    const card = options.nth(i);
    const state = await card.getAttribute('data-state');
    if (state === 'dimmed') continue;

    await expect(card).toBeEnabled({ timeout: 6000 });
    await card.click();

    await expect
      .poll(async () => card.getAttribute('data-state'), { timeout: 2000 })
      .toMatch(/correct|wrong|dimmed/);

    const afterState = await card.getAttribute('data-state');
    if (afterState === 'correct') {
      return;
    }

    // Wrong tap: wait for wiggle/replay to return to WaitingTap
    await page.waitForTimeout(700);
  }
}

test.describe('BunyiCeria E2E', () => {
  test('full 5-question round with auto 2->3 choices, dimming, spam safety, and zero external requests', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    const externalRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (url.startsWith('http://') || url.startsWith('https://')) {
        const origin = new URL(url).origin;
        if (origin !== 'http://127.0.0.1:4173') {
          externalRequests.push(url);
        }
      }
    });

    await page.addInitScript(DETERMINISTIC_RNG_SCRIPT);
    await page.goto('/');
    await expect(page.getByTestId('btn-play-mix')).toBeVisible();

    // Start mix round
    await page.getByTestId('btn-play-mix').click();

    // Verify auto progression: Q1=2, Q2=2, Q3=3, Q4=3, Q5=3
    const expectedCounts = [2, 2, 3, 3, 3];
    for (let qIdx = 0; qIdx < expectedCounts.length; qIdx += 1) {
      const options = page.locator('[data-testid^="card-option-"]');
      await expect(options).toHaveCount(expectedCounts[qIdx]!);

      // Test dimming on Question 1 by intentionally tapping wrong twice
      if (qIdx === 0) {
        const firstCard = options.nth(0);
        const secondCard = options.nth(1);
        await expect(firstCard).toBeEnabled({ timeout: 6000 });
        await firstCard.click();
        if ((await firstCard.getAttribute('data-state')) === 'correct') {
          // If first was right, skip dimming check here and finish Q1
        } else {
          // Confirm 1st wrong tap shows wiggle/wrong state before returning to enabled
          await expect(firstCard).toHaveAttribute('data-state', 'wrong', { timeout: 2000 });
          await expect(firstCard).toBeEnabled({ timeout: 6000 });
          await firstCard.click();
          await expect(firstCard).toHaveAttribute('data-state', 'dimmed', { timeout: 6000 });
          await expect(firstCard).toBeDisabled();
          await expect(secondCard).toBeEnabled({ timeout: 6000 });
          await secondCard.click();
        }
      } else {
        await solveCurrentQuestion(page);
      }

      // Spam click speaker & celebrate phase must not break star progression
      const speaker = page.getByTestId('btn-speaker');
      if (qIdx < 4) {
        await expect(page.getByTestId('progress-stars')).toHaveAttribute(
          'aria-label',
          `${qIdx + 1} / 5`,
          { timeout: 6000 },
        );
        // Wait for next question to load (ensure previous question's celebration/dimmed state is gone)
        await expect(options).toHaveCount(expectedCounts[qIdx + 1]!, { timeout: 8000 });
        await expect(
          page.locator('[data-testid^="card-option-"][data-state="correct"]'),
        ).toHaveCount(0, { timeout: 8000 });
        await expect(
          page.locator('[data-testid^="card-option-"][data-state="dimmed"]'),
        ).toHaveCount(0, { timeout: 8000 });
        // Rapid speaker spam must not crash
        await speaker.click();
        await speaker.click();
        await speaker.click();
      }
    }

    await expect(page.getByTestId('screen-round-complete')).toBeVisible({ timeout: 10000 });
    await expect(page.getByTestId('new-sticker-reward')).toBeVisible();
    await expect(page.getByTestId('btn-play-again')).toBeVisible();
    await expect(page.getByTestId('btn-back-home')).toBeVisible();
    expect(externalRequests).toEqual([]);
  });

  test('parent gate rejects short tap, opens on 3s hold, and persists prefs across reload', async ({
    page,
  }) => {
    await page.goto('/');
    const gate = page.getByTestId('btn-parent-gate');
    await expect(gate).toBeVisible();

    // Short tap must NOT open parent settings
    await gate.click();
    await expect(page.getByTestId('panel-parent-settings')).toHaveCount(0);

    // Hold >= 3000ms must open parent settings
    const box = (await gate.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(3250);
    await page.mouse.up();

    const panel = page.getByTestId('panel-parent-settings');
    await expect(panel).toBeVisible();

    // Change language to EN and choice mode to 3
    await page.getByTestId('toggle-lang-en').click();
    await page.getByTestId('select-choice-3').click();
    await page.getByTestId('toggle-vo').click();
    await page.getByTestId('btn-parent-close').click();
    await expect(panel).toHaveCount(0);

    // Reload and verify persistence via Home + Parent Area + Round choice count
    await page.reload();
    await expect(page.getByTestId('btn-play-mix')).toBeVisible();
    await page.getByTestId('btn-play-mix').click();
    await expect(page.locator('[data-testid^="card-option-"]')).toHaveCount(3);

    // Return home & verify saved toggles in Parent Area
    await page.getByTestId('btn-home').click();
    const gate2 = page.getByTestId('btn-parent-gate');
    const box2 = (await gate2.boundingBox())!;
    await page.mouse.move(box2.x + box2.width / 2, box2.y + box2.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(3250);
    await page.mouse.up();

    await expect(page.getByTestId('toggle-lang-en')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByTestId('select-choice-3')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByTestId('toggle-vo')).toHaveAttribute('aria-pressed', 'false');
  });

  test('handles portrait mobile and landscape tablet layouts without horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByTestId('btn-category-animals').click();
    await expect(page.locator('[data-testid^="card-option-"]')).toHaveCount(2);

    const portraitOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(portraitOverflow).toBe(false);

    await page.setViewportSize({ width: 1024, height: 768 });
    const landscapeOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(landscapeOverflow).toBe(false);
  });

  test('opens soundboard and sticker book from home and returns cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const homeOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(homeOverflow).toBe(false);

    await page.getByTestId('btn-soundboard').click();
    await expect(page.getByTestId('screen-soundboard')).toBeVisible();
    await expect(page.locator('[data-testid^="soundboard-item-"]')).toHaveCount(36);
    const sbOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(sbOverflow).toBe(false);
    await page.getByTestId('btn-soundboard-home').click();

    await expect(page.getByTestId('btn-sticker-book')).toBeVisible();
    await page.getByTestId('btn-sticker-book').click();
    await expect(page.getByTestId('screen-sticker-book')).toBeVisible();
    await page.getByTestId('btn-sticker-home').click();
    await expect(page.getByTestId('btn-play-mix')).toBeVisible();
  });

  test('opens two-sound sequence mode, soundboard filter, and persists auto-replay + sticker reset', async ({
    page,
  }) => {
    await page.goto('/');
    await page.evaluate(() => {
      window.localStorage.setItem(
        'bunyiceria.stickers',
        JSON.stringify({ version: 1, unlockedIds: ['cat', 'dog'] }),
      );
    });
    await page.reload();
    await expect(page.getByTestId('btn-sticker-book')).toContainText('2/36');

    // Open two-sound sequence mode and return home
    await page.getByTestId('btn-sequence-mode').click();
    await expect(page.getByTestId('screen-sequence-mode')).toBeVisible();
    await expect(page.locator('[data-testid^="sequence-card-"]')).toHaveCount(3);
    await page.getByTestId('btn-sequence-home').click();
    await expect(page.getByTestId('btn-play-mix')).toBeVisible();

    // Soundboard filter & tap item
    await page.getByTestId('btn-soundboard').click();
    await page.getByTestId('soundboard-item-cat').click();
    await page.getByTestId('btn-soundboard-home').click();

    // Open Parent Area: toggle auto-replay & 2-step reset stickers
    const gate = page.getByTestId('btn-parent-gate');
    const box = (await gate.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(3250);
    await page.mouse.up();

    await expect(page.getByTestId('select-auto-replay-12s')).toBeVisible();
    await page.getByTestId('select-auto-replay-12s').click();
    await page.getByTestId('toggle-auto-replay').click();

    await page.getByTestId('btn-reset-stickers').click();
    await expect(page.getByTestId('btn-confirm-reset-stickers')).toBeVisible();
    await page.getByTestId('btn-confirm-reset-stickers').click();
    await page.getByTestId('btn-parent-close').click();

    await expect(page.getByTestId('btn-sticker-book')).toContainText('0/36');
    await page.reload();
    await expect(page.getByTestId('btn-sticker-book')).toContainText('0/36');

    // Verify auto-replay setting persisted
    const gate2 = page.getByTestId('btn-parent-gate');
    const box2 = (await gate2.boundingBox())!;
    await page.mouse.move(box2.x + box2.width / 2, box2.y + box2.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(3250);
    await page.mouse.up();
    await expect(page.getByTestId('toggle-auto-replay')).toHaveAttribute('aria-checked', 'false');
  });
});
