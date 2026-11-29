import type { Page } from '@playwright/test';

export class PythonTutorialPage {
  constructor(private readonly page: Page) {}

  async openVariables(): Promise<void> {
    await this.page.getByRole('link', { name: /^Python Variables/ }).click();
  }

  async openVariableNames(): Promise<void> {
    await this.page.getByRole('link', { name: 'Variable Names', exact: true }).click();
  }
}
