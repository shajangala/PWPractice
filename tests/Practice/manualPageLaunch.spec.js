import{test,chromium} from '@playwright/test';
test('Launch manual page', async()=>{

    const browser = await chromium.launch({headless:false}); // launching the browser without headless mode
    const context = await browser.newContext(); // creating a context in the browser
    const page = await context.newPage(); // creating a page/tab inside the context

    await page.goto("https://www.google.com/");
    await browser.close();
});