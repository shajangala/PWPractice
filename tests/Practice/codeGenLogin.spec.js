import { test, expect } from '@playwright/test';

test('Admin login', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  const username=  page.getByRole('textbox', { name: 'Username' });
  await username.fill('Admin');
  const password = page.getByRole('textbox', { name: 'Password' });
  await password.fill('admin123');
  const loginButton= page.getByRole('button', { name: 'Login' });
  await loginButton.click();
  const homeDash= page.getByRole('heading', { name: 'Dashboard' });
  await expect(homeDash).toBeVisible();
  await expect(homeDash).toContainText('Dashboard');
});