// Dropdown is a list of options where user picks one option like country,gender
import {test,expect} from '@playwright/test';
test('Native dropdown',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/dropdown');
     await page.locator('#dropdown').selectOption({label:'Option 2'});
     await expect(page.locator('#dropdown')).toHaveValue('2');
     await page.locator('#dropdown').selectOption({index:1});
     await expect(page.locator('#dropdown option:checked')).toHaveText('Option 1');
});

test('Multi select Dropdown',async({page})=>
{
     await page.goto('https://demoqa.com/select-menu');
     await page.locator('#cars').selectOption(['Volvo','Audi']);
     await expect(page.locator('#cars')).toHaveValues(['volvo','audi']);
     await page.locator('#cars').selectOption('Saab');
     await expect(page.locator('#cars option:checked')).toHaveText('Saab');
     await page.locator('#cars').selectOption([]);
     await expect(page.locator('#cars')).toHaveValues([]);
});

test('Custom (Bootstrap) dropdown',async({page})=>
{
   await page.goto('https://demoqa.com/select-menu');
   await page.locator('#withOptGroup').click();
   await page.getByText('Group 2, option 1',{exact:true}).click();
   await expect(page.locator('#withOptGroup')).toContainText('Group 2, option 1');
   // await page.locator('#withOptGroup').selectOption('Group 2, option 1');
});

test('Autocomplete',async({page})=>
{
    await page.goto('https://demoqa.com/select-menu');
    await page.locator('#selectOne input').pressSequentially("Mr",{delay:1000});
    await page.getByText('Mrs.',{exact:true}).click();
    await expect(page.locator('#selectOne')).toContainText('Mrs.');

});