// custom Assertion- 2 ways
// way1- Repeated assertion we kept in a function 
import {test,expect} from '@playwright/test';

async function checkButtonLogin(page){
    await expect(page).toHaveTitle('The Internet');
    await expect(page.locator('button[type="submit"]')).toBeEnabled();
}

test('custom Assertion1',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/login');
     await checkButtonLogin(page);
});
//way2- creating the user defined reusable custom assertion 
expect.extend({
    toBeEven(number)
      {
         const result= number%2===0;
         return {
            pass:result,
            message:()=> `The number ${number} is ${pass?'':'not '} even.`,
         };
           
      }
});
test('custom Assertion2',async({page})=>{
    await expect(4).toBeEven();
    await expect(3).not.toBeEven();
});