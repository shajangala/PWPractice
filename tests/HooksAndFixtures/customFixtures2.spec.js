import{test as base,expect} from '@playwright/test';

const test=base.extend({
    expectedHeading:async({},use)=>
        {
            await use('Checkboxes');
        },
     checkboxpage:async({page},use)=>
        {
             await page.goto('https://the-internet.herokuapp.com/checkboxes');
             await use(page);
        },
});

test('Checking heading',async({expectedHeading,checkboxpage})=>
{
      await expect(checkboxpage.getByRole('heading',{name:'Checkboxes'})).toHaveText(expectedHeading);
});

test('Checkbox2 is checked',async({checkboxpage})=>
{
       await expect(checkboxpage.getByRole('checkbox').nth(1)).toBeChecked();
});