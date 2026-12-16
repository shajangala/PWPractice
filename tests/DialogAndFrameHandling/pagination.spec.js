// Pagination is a large table where the data will be present in multiple page and at the bottom we have 1,2,3... prev and last also present

import{test,expect} from '@playwright/test';

test('Pages and Rows',async({page})=>
{
     await page.goto('https://testautomationpractice.blogspot.com/');
     const pageLinks= page.locator('#pagination li a')
     await expect(pageLinks).toHaveCount(4);
     const rows=await page.locator('#productTable tbody tr').count();
     expect(rows).toBe(5);
     await pageLinks.nth(2).click();
     await expect(pageLinks.nth(2)).toHaveClass('active');
     await expect(page.locator('#productTable tbody tr td:nth-child(2)').nth(0)).toHaveText('Smart Home Hub',{exact:true});
});

test('Storing all the names in array',async({page})=>
{
     await page.goto('https://testautomationpractice.blogspot.com/');
     const pageLinks= page.locator('#pagination li a');
     const total=await pageLinks.count();
     const names=[];
     for(let i=0;i<total;i++)
     {
          await pageLinks.nth(i).click();
        const perPageNames=await page.locator('#productTable tbody tr td:nth-child(2)').allTextContents();
        names.push(...perPageNames);

     }
     console.log(names);
     expect(names).toHaveLength(20);
     expect(names).toContain('Router');

});