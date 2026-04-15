import { Locator, Page } from '@playwright/test';

const SELECTORS = {
  WRAPPER: '.sc-dino-typography-h > [class^=widget__]',
  WIDGET_BODY: '[class^=widgetWrapper] > [class^=widget__]',
  HEADER_TEXT: 'header h5',
  BUTTON_OPEN: '[data-test=openWidget]',
  BUTTON_WRITE_TO_US: '[class^=btn]',
  ARTICLE_POPULAR_LIST_ITEM: '[class^=popularTitle__] + ul[class^=articles__] > li',
} as const;

export class WidgetPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private wrapper(): Locator {
    return this.page.locator(SELECTORS.WRAPPER);
  }

  async openWidget(): Promise<void> {
    await this.wrapper().locator(SELECTORS.BUTTON_OPEN).click();
  }

  async getPopularArticles(): Promise<Locator[]> {
    return this.wrapper().locator(SELECTORS.ARTICLE_POPULAR_LIST_ITEM).all();
  }

  async clickWriteToUs(): Promise<void> {
    await this.wrapper().locator(SELECTORS.BUTTON_WRITE_TO_US).click();
  }

  getTitleLocator(): Locator {
    return this.wrapper().locator(SELECTORS.HEADER_TEXT);
  }

  getWidgetBody(): Locator {
    return this.page.locator(SELECTORS.WIDGET_BODY);
  }
}