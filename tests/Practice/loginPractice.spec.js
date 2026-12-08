import {test,expect} from '@playwright/test';
test('Login validation', async({page})=>
{
      const username=page.getByPlaceholder('Username');
      const password=page.getByPlaceholder('Password');
      const loginButton=page.getByRole('button',{name:'Login'});
      const dashBoardText=page.locator('.oxd-topbar-header-breadcrumb-module');
      await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
      await username.fill('Admin');
      await password.fill('admin123');
      await loginButton.click();
      await expect(dashBoardText).toHaveText(/^Dashboard/);
      await expect(page).toHaveURL(/dashboard/);
});