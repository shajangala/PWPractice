//page.on()- Keep listening, whenever this particular event happens execute function.

import {test,expect} from '@playwright/test';

test('Page errors',async({page})=>{
    const errors=[];
   page.on('pageerror', error=>
   {
      errors.push(error.message);
   });
   await page.goto('https://the-internet.herokuapp.com/javascript_error');
   expect(errors).toHaveLength(1);
   console.log(errors);
});

test('404 response',async({page})=>{
       let status;
       page.on('response',response=>{
        if(response.url().includes('status_codes/404'))
        {
            status=response.status();
        }
       });
       await page.goto('https://the-internet.herokuapp.com/status_codes');
       await page.getByRole('link', { name: '404' }).click();
       await expect(page).toHaveURL(/404/);
       expect(status).toBe(404);    
});


test('URL',async({page})=>
{
     const urls=[];
     page.on('request',re=>
     {
         urls.push(re.url());
     });
     await page.goto('https://the-internet.herokuapp.com/');
     console.log(urls);
     expect(urls[0]).toBe('https://the-internet.herokuapp.com/');
});