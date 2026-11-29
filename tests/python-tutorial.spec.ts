import { expect, test } from '@playwright/test';
import { PythonTutorialPage } from '../pages/python-tutorial.page';
import { W3SchoolsHomePage } from '../pages/w3schools-home.page';
import { registerW3SchoolsHooks } from './hooks';

registerW3SchoolsHooks();

test('opens Python Variables and Variable Names', async ({ page }) => {
  const homePage = new W3SchoolsHomePage(page);
  const pythonTutorialPage = new PythonTutorialPage(page);

  await homePage.openTutorial('PYTHON');
  await expect(page).toHaveURL('https://www.w3schools.com/python/default.asp');

  await pythonTutorialPage.openVariables();
  await expect(page).toHaveURL('https://www.w3schools.com/python/python_variables.asp');

  await pythonTutorialPage.openVariableNames();
  await expect(page).toHaveURL('https://www.w3schools.com/python/python_variables_names.asp');
});
