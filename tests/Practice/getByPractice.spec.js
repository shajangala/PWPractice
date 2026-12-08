import{test,expect} from '@playwright/test';

test('getBy Practice',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
    await page.getByRole('button',{name:'Primary Action'}).click();
    await page.getByLabel('Username:').fill('Admin');
    await page.getByRole('checkbox',{name:'Accept terms'}).check();
    await page.getByRole('button',{name:'Div with button role'}).click();
    await page.getByRole('button',{name:'Toggle Button'}).click();
    await expect(page.getByRole('menuitem',{name:'Home'})).toBeVisible();

    await expect(page.getByText('This paragraph contains some')).toBeVisible();
    await expect(page.getByText('List item 1')).toBeVisible();
    await page.getByRole('button',{name:'Submit Form'}).click();
    await page.getByLabel('Email Address:').fill('shah@example.com');
    await page.getByLabel('Password:').fill('12345');
    await page.getByLabel('Your Age:').fill('20');
    await page.getByLabel('Standard').check();
    await page.getByPlaceholder('Search products...').fill('shoes');
    await page.getByPlaceholder('Phone number (xxx-xxx-xxxx)').fill('7656789765');

    await expect(page.getByAltText('logo image')).toBeVisible();
    await expect(page.getByTitle('Tooltip text')).toBeVisible();
    await page.getByTitle('Click to save your changes').click();

    await expect(page.getByText('Form Elements')).toBeVisible();
    await expect(page.getByRole('heading',{name:'Form Elements',level:3})).toBeVisible();
    await expect(page.getByRole('alert')).toHaveText('This is an important alert message!');
    await expect(page.getByText('colored text')).toBeVisible();
    await expect(page.getByTestId('profile-email')).toBeVisible();
     await expect(page.getByTestId('profile-email')).toHaveText('john.doe@example.com');
});