import { test, expect } from '@playwright/test';
import { WidgetPage } from './widget.page';

test.describe('Uchi.ru widget', () => {
  let widgetPage: WidgetPage;

  test.beforeEach(async ({ page }) => {
    widgetPage = new WidgetPage(page);
    await page.goto('/');

    const cookieBtn = page.locator('._UCHI_COOKIE__button');
    if (await cookieBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await cookieBtn.click();
    }
  });

  test('opens', async () => {
    await widgetPage.openWidget();
    await expect(widgetPage.getWidgetBody()).toBeVisible();
  });

  test('has correct title', async () => {
    await widgetPage.openWidget();
    
    const articles = await widgetPage.getPopularArticles();
    expect(articles.length).toBeGreaterThan(0);

    await articles[0].click();
    await widgetPage.clickWriteToUs();

    await expect(widgetPage.getTitleLocator()).toHaveText('Связь с поддержкой');
  });
});