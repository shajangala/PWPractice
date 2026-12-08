import { test, expect } from '@playwright/test';

/*
  LOCATOR DRILL
  Each section = 1 SAMPLE test (already written, read it and run it) + QUESTION tests (you write the line).
  Run:  npx playwright test locatorDrill --project=chromium --retries=0
  Rule: an empty question test PASSES because it checks nothing. Write your line, see it pass,
        then change the expected value to something wrong: it must FAIL. Then change it back.
*/

const html = `
<h1>Shop</h1>

<form id="login">
  <input type="text" name="username" placeholder="Username">
  <input type="password" name="password" placeholder="Password">
  <button type="submit">Login</button>
</form>

<ul id="fruits">
  <li>Apple</li>
  <li>Banana</li>
  <li>Cherry</li>
  <li>Mango</li>
  <li>Orange</li>
</ul>

<div class="card"><h3>Product A</h3><button onclick="show('Added A')">Add to cart</button></div>
<div class="card"><h3>Product B</h3><button onclick="show('Added B')">Add to cart</button></div>
<div class="card"><h3>Product C</h3><span class="badge">Sold out</span></div>

<table id="users">
  <tr><th>Name</th><th>Email</th><th>Action</th></tr>
  <tr><td>John</td><td>john@mail.com</td><td><button onclick="show('Edit John')">Edit</button></td></tr>
  <tr><td>Mary</td><td>mary@mail.com</td><td><button onclick="show('Edit Mary')">Edit</button></td></tr>
</table>

<input type="checkbox" id="news" checked><label for="news">Newsletter</label>
<input type="checkbox" id="sms"><label for="sms">SMS</label>

<div role="tablist">
  <button role="tab" aria-selected="true">Profile</button>
  <button role="tab" aria-selected="false">Settings</button>
</div>

<p id="result"></p>
<script>function show(text) { document.getElementById('result').textContent = text; }</script>
`;

test.beforeEach(async ({ page }) => {
  await page.setContent(html);
});

// =====================================================================
// SECTION 1: CSS SELECTORS   page.locator('…')
// =====================================================================
test.describe('1. CSS selectors', () => {

  test('SAMPLE: CSS examples', async ({ page }) => {
    // attribute selector, then fill
    await page.locator('[name="password"]').fill('secret');
    await expect(page.locator('[name="password"]')).toHaveValue('secret');

    // :nth-child counts from 1
    await expect(page.locator('#fruits li:nth-child(1)')).toHaveText('Apple');

    // formula: first 2 (n = 0, 1, 2… → 2, 1, 0)
    await expect(page.locator('#fruits li:nth-child(-n+2)')).toHaveText(['Apple', 'Banana']);

    // :has() = card that has a badge inside
    await expect(page.locator('.card:has(.badge)')).toContainText('Product C');
  });

  test('Q1. attribute selector: fill the username field with "Admin"', async ({ page }) => {
    // your line here
      await page.locator('[name="username"]').fill('Admin');
      await expect(page.locator('[name="username"]')).toHaveValue('Admin');
  });

  test('Q2. :nth-child: the 3rd fruit has text Cherry', async ({ page }) => {
    // your line here
    await expect(page.locator('#fruits li:nth-child(3)')).toHaveText('Cherry');
  });

  test('Q3. :nth-last-child formula: the LAST 2 fruits are Mango and Orange (use an array)', async ({ page }) => {
    // your line here
    await expect(page.locator('#fruits li:nth-last-child(-n+2)')).toHaveText(['Mango','Orange']);
  });

  test('Q4. :nth-child(odd): there are 3 fruits at odd positions', async ({ page }) => {
    // your line here
    // Apple,Cherry,Orange
    await expect(page.locator('#fruits li:nth-child(odd)')).toHaveText(['Apple','Cherry','Orange']);
  });

  test('Q5. :has-text(): click Product B\'s Add to cart button', async ({ page }) => {
    // your line here
    await page.locator('.card:has-text("Product B")').getByRole('button',{name:'Add to Cart'}).click();
    await expect(page.locator('#result')).toHaveText('Added B');
  });

  test('Q6. tag + attribute: the button with type="submit" has text Login', async ({ page }) => {
    // your line here
    await expect(page.locator('button[type="submit"]')).toHaveText('Login');
  });
});

// =====================================================================
// SECTION 2: XPATH   page.locator('//…')
// =====================================================================
test.describe('2. XPath', () => {

  test('SAMPLE: XPath examples', async ({ page }) => {
    // exact text
    await expect(page.locator('//h1[text()="Shop"]')).toBeVisible();

    // attribute with @
    await expect(page.locator('//input[@name="username"]')).toBeEmpty();

    // following-sibling: from John's name cell to the next cell
    await expect(page.locator('//td[text()="John"]/following-sibling::td[1]')).toHaveText('john@mail.com');

    // (…)[1] = first in the whole page list
    await expect(page.locator('(//ul[@id="fruits"]/li)[1]')).toHaveText('Apple');
  });

  test('Q7. @attribute: fill the input with type="password" with "secret"', async ({ page }) => {
    // your line here
    await page.locator('//input[@name="password"]').fill('secret');

    await expect(page.locator('[name="password"]')).toHaveValue('secret');
  });

  test('Q8. contains(text()): the fruit that contains "Ch" has text Cherry', async ({ page }) => {
    // your line here
    await expect(page.locator('//ul[@id="fruits"]/li[contains(text(),"Ch")]')).toHaveText('Cherry');
  });
  /*
  <table id="users">
  <tr><th>Name</th><th>Email</th><th>Action</th></tr>
  <tr><td>John</td><td>john@mail.com</td><td><button onclick="show('Edit John')">Edit</button></td></tr>
  <tr><td>Mary</td><td>mary@mail.com</td><td><button onclick="show('Edit Mary')">Edit</button></td></tr>
</table>
*/
  test('Q9. following-sibling: Mary\'s email cell has text mary@mail.com', async ({ page }) => {
    // your line here
    await expect(page.locator('//td[text()="Mary"]/following-sibling::td[1]')).toHaveText("mary@mail.com");
  });

  test('Q10. preceding-sibling: start from mary@mail.com, the name cell has text Mary', async ({ page }) => {
    // your line here
    await expect(page.locator('//td[text()="mary@mail.com"]/preceding-sibling::td[1]')).toHaveText("Mary");
  });

  test('Q11. parent:: click Mary\'s Edit button (go up to the row, then down to the button)', async ({ page }) => {
    // your line here
      await page.locator('//td[text()="Mary"]/parent::tr//button').click();
    await expect(page.locator('#result')).toHaveText('Edit Mary');
  });

  test('Q12. last(): the last fruit has text Orange', async ({ page }) => {
    // your line here]
    await expect(page.locator('//ul[@id="fruits"]/li[last()]')).toHaveText('Orange');

  });
});

// =====================================================================
// SECTION 3: BUILT-IN LOCATORS   getBy… + filter / nth / chaining
// =====================================================================
test.describe('3. Built-in locators', () => {

  test('SAMPLE: built-in examples', async ({ page }) => {
    // getByRole with name
    await expect(page.getByRole('heading', { name: 'Product A' })).toBeVisible();

    // getByPlaceholder
    await page.getByPlaceholder('Password').fill('secret');
    await expect(page.getByPlaceholder('Password')).toHaveValue('secret');

    // getByLabel + state
    await expect(page.getByLabel('Newsletter')).toBeChecked();

    // filter + chaining: John's row → Edit button inside it
    await page.getByRole('row').filter({ hasText: 'John' }).getByRole('button', { name: 'Edit' }).click();
    await expect(page.locator('#result')).toHaveText('Edit John');

    // .nth() counts from 0
    await expect(page.getByRole('listitem').nth(0)).toHaveText('Apple');
  });

  test('Q13. getByPlaceholder: fill the username field with "Admin"', async ({ page }) => {
    // your line here
       await page.getByPlaceholder("username").fill("Admin");
    await expect(page.locator('[name="username"]')).toHaveValue('Admin');
  });

  test('Q14. getByRole + level: the "Shop" heading (level 1) is visible', async ({ page }) => {
    // your line here
    await expect(page.getByRole('heading',{level:1,name:"Shop"})).toBeVisible();
  });

  test('Q15. getByRole + count: there are 5 list items', async ({ page }) => {
    // your line here
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('Q16. getByRole + .nth(): the 3rd list item has text Cherry', async ({ page }) => {
    // your line here
    await expect(page.getByRole('listitem').nth(2)).toHaveText("Cherry");
  });
/*
<div class="card"><h3>Product A</h3><button onclick="show('Added A')">Add to cart</button></div>
<div class="card"><h3>Product B</h3><button onclick="show('Added B')">Add to cart</button></div>
<div class="card"><h3>Product C</h3><span class="badge">Sold out</span></div>
*/
  test('Q17. filter + chaining: click Product B\'s Add to cart button', async ({ page }) => {
    // your line here
      await page.locator('.card').filter({hasText:'Product B'}).getByRole('button',{name:"Add to cart"}).click();
    await expect(page.locator('#result')).toHaveText('Added B');
  });

  test('Q18. filter hasNot: 2 cards are not sold out', async ({ page }) => {
    // your line here
    await expect(page.locator('.card').filter({hasNot:page.locator('.badge')})).toHaveCount(2);
  });

  /*
  <table id="users">
  <tr><th>Name</th><th>Email</th><th>Action</th></tr>
  <tr><td>John</td><td>john@mail.com</td><td><button onclick="show('Edit John')">Edit</button></td></tr>
  <tr><td>Mary</td><td>mary@mail.com</td><td><button onclick="show('Edit Mary')">Edit</button></td></tr>
</table>
*/

  test('Q19. row + filter: click Mary\'s Edit button', async ({ page }) => {
    // your line here
    await page.getByRole('row').filter({hasText:'Mary'}).getByRole('button',{name:'Edit'}).click();

    await expect(page.locator('#result')).toHaveText('Edit Mary');
  });

  /*
       <input type="checkbox" id="news" checked><label for="news">Newsletter</label>
       <input type="checkbox" id="sms"><label for="sms">SMS</label>

       <div role="tablist">
         <button role="tab" aria-selected="true">Profile</button>
         <button role="tab" aria-selected="false">Settings</button>
       </div>
  */

  test('Q20. getByRole + not: the SMS checkbox is not checked', async ({ page }) => {
    // your line here
    await expect(page.getByRole('checkbox',{name:'SMS'})).not.toBeChecked();
  });

  test('Q21. getByRole + selected: the selected tab has text Profile', async ({ page }) => {
    // your line here
    await expect(page.getByRole('tab',{selected:true})).toHaveText("Profile");
  });
});
