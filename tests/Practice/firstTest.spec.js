import{test,expect} from '@playwright/test';
test('Login has Title', async({page})=>{
await page.goto("https://example.com");
await expect(page).toHaveTitle(/^Example/);
});