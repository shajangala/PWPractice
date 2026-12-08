import { test, expect } from '@playwright/test';

/*
  DAILY LOCATOR WARM-UP (15 min, NO notes)
  One locator type per day. Only do TODAY's section.
  Run one day:  npx playwright test locatorDaily -g "Day 1" --project=chromium --retries=0
  Some tests have a check already written after the gap. For the others, write the check yourself.
*/

const html = `
<nav aria-label="Main">
  <a href="#home" onclick="show('Home clicked')">Home</a>
  <a href="#about" onclick="show('About clicked')">About us</a>
  <a href="#contact" onclick="show('Contact clicked')">Contact</a>
</nav>

<h1>Account</h1>
<h2>Profile</h2>
<h2>Settings</h2>
<h3>Privacy</h3>

<img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="Company logo" width="40" height="40">

<form onsubmit="event.preventDefault()">
  <label for="first">First name</label>
  <input id="first" placeholder="Enter first name">

  <label>Last name <input id="last" placeholder="Enter last name"></label>

  <span id="emailLbl">Email address</span>
  <input id="email" aria-labelledby="emailLbl" placeholder="name@example.com">

  <input id="phone" aria-label="Phone number" placeholder="+31 6 12345678">

  <label for="country">Country</label>
  <select id="country"><option>India</option><option>Netherlands</option></select>

  <fieldset>
    <legend>Plan</legend>
    <input type="radio" id="free" name="plan" checked><label for="free">Free</label>
    <input type="radio" id="pro" name="plan"><label for="pro">Pro</label>
  </fieldset>

  <input type="checkbox" id="terms"><label for="terms">I accept the terms</label>

  <button type="button" data-testid="save-btn" onclick="show('Saved')">Save profile</button>
  <button type="button" aria-label="Close" title="Close window" onclick="show('Closed')">✕</button>
  <button type="button" data-testid="delete-btn" disabled>Delete account</button>
</form>

<p title="Last login time">Last login: today</p>
<p data-testid="welcome-msg">Welcome back, Admin!</p>
<p>Need help? Read our <a href="#faq" onclick="show('FAQ clicked')">FAQ page</a>.</p>

<ul id="tags">
  <li class="tag">New</li>
  <li class="tag hot">Popular</li>
  <li class="tag">Sale</li>
  <li class="tag hot">Popular items</li>
</ul>

<table id="team">
  <tr><th>Name</th><th>Role</th><th>Action</th></tr>
  <tr><td>Asha</td><td>Admin</td><td><button onclick="show('Edit Asha')">Edit</button></td></tr>
  <tr><td>Ravi</td><td>Editor</td><td><button onclick="show('Edit Ravi')">Edit</button></td></tr>
  <tr><td>Lena</td><td>Viewer</td><td><button onclick="show('Edit Lena')">Edit</button></td></tr>
</table>

<p id="result"></p>
<script>function show(text) { document.getElementById('result').textContent = text; }</script>
`;

test.beforeEach(async ({ page }) => {
  await page.setContent(html);
});

// =====================================================================
test.describe('Day 1 (Dec 7): getByRole', () => {
  test('R1. the "Profile" heading (level 2) is visible', async ({ page }) => {
    // your line here
    await expect(page.getByRole('heading',{name:'Profile',level:2})).toBeVisible();
  });
  test('R2. click the link "About us"', async ({ page }) => {
    // your line here
     await page.getByRole('link',{name:'About us'}).click();
    await expect(page.locator('#result')).toHaveText('About clicked');
  });
  test('R3. click the ✕ button (its name comes from aria-label)', async ({ page }) => {
    // your line here
   await page.getByRole('button',{name:'Close'}).click();
    await expect(page.locator('#result')).toHaveText('Closed');
  });
  test('R4. there are 2 headings of level 2', async ({ page }) => {
    // your line here
    await expect(page.getByRole('heading',{level:2})).toHaveCount(2);
  });
  test('R5. fill the textbox "Phone number" with "12345"', async ({ page }) => {
    // your line here
    await page.getByRole('textbox',{name:'Phone number'}).fill("12345");
    await expect(page.locator('#phone')).toHaveValue('12345');
  });
  test('R6. the radio button "Free" is checked', async ({ page }) => {
    // your line here
    await expect(page.getByRole('radio',{name:'Free'})).toBeChecked();
  });
});

// =====================================================================
test.describe('Day 2 (Dec 8): getByLabel', () => {
  test('L1. fill "First name" with "Asha" (label with for=)', async ({ page }) => {
    // your line here
    await page.getByLabel('First name').fill("Asha");
    await expect(page.locator('#first')).toHaveValue('Asha');
  });
  test('L2. fill "Last name" with "Rao" (label WRAPS the input)', async ({ page }) => {
    // your line here
    await page.getByLabel('Last name').fill("Rao");
    await expect(page.locator('#last')).toHaveValue('Rao');
  });
  test('L3. fill "Email address" with "a@b.com" (aria-labelledby)', async ({ page }) => {
    // your line here
    await page.getByLabel('Email address').fill("a@b.com");
    await expect(page.locator('#email')).toHaveValue('a@b.com');
  });
  test('L4. fill "Phone number" with "999" (aria-label)', async ({ page }) => {
    // your line here
    await page.getByLabel('Phone number').fill("999");
    await expect(page.locator('#phone')).toHaveValue('999');
  });
  test('L5. "Country" has the value "India"', async ({ page }) => {
    // your line here
    await expect(page.getByLabel('Country')).toHaveValue("India");
  });
  test('L6. "I accept the terms" is NOT checked', async ({ page }) => {
    // your line here
    await expect(page.getByLabel('I accept the terms')).not.toBeChecked();
  });
});

// =====================================================================
test.describe('Day 3 (Dec 9): getByText', () => {
  test('T1. "Welcome back, Admin!" is visible', async ({ page }) => {
    // your line here
  
  });
  test('T2. the paragraph containing "Last login" is visible (partial text)', async ({ page }) => {
    // your line here
  });
  test('T3. click the "FAQ page" link text', async ({ page }) => {
    // your line here

    await expect(page.locator('#result')).toHaveText('FAQ clicked');
  });
  test('T4. 2 elements contain the word "Popular"', async ({ page }) => {
    // your line here
  });
  test('T5. the tag that is EXACTLY "Popular" is visible (only 1!)', async ({ page }) => {
    // your line here
  });
});

// =====================================================================
test.describe('Day 4 (Dec 10): getByPlaceholder / getByAltText / getByTitle / getByTestId', () => {
  test('P1. fill the field with placeholder "Enter first name" with "Asha"', async ({ page }) => {
    // your line here

    await expect(page.locator('#first')).toHaveValue('Asha');
  });
  test('P2. the image "Company logo" is visible', async ({ page }) => {
    // your line here
  });
  test('P3. the element with title "Last login time" has text "Last login: today"', async ({ page }) => {
    // your line here
  });
  test('P4. click the element with title "Close window"', async ({ page }) => {
    // your line here

    await expect(page.locator('#result')).toHaveText('Closed');
  });
  test('P5. click test id "save-btn"', async ({ page }) => {
    // your line here

    await expect(page.locator('#result')).toHaveText('Saved');
  });
  test('P6. test id "delete-btn" is disabled', async ({ page }) => {
    // your line here
  });
  test('P7. test id "welcome-msg" has text "Welcome back, Admin!"', async ({ page }) => {
    // your line here
  });
});

// =====================================================================
test.describe('Day 5 (Dec 11): CSS part 1 (id, class, attribute, child)', () => {
  test('C1. fill #first with "Asha" (id)', async ({ page }) => {
    // your line here

    await expect(page.locator('#first')).toHaveValue('Asha');
  });
  test('C2. there are 4 elements with class "tag" (class)', async ({ page }) => {
    // your line here
  });
  test('C3. click the button with aria-label="Close" (attribute)', async ({ page }) => {
    // your line here

    await expect(page.locator('#result')).toHaveText('Closed');
  });
  test('C4. 2 inputs have a placeholder that STARTS WITH "Enter" (^=)', async ({ page }) => {
    // your line here
  });
  test('C5. the nav has 3 DIRECT-child links (>)', async ({ page }) => {
    // your line here
  });
  test('C6. 2 elements have BOTH classes "tag" and "hot" (two classes)', async ({ page }) => {
    // your line here
  });
});

// =====================================================================
test.describe('Day 6 (Dec 12): CSS part 2 (nth-child, formulas, has-text)', () => {
  test('C7. the 3rd tag is "Sale" (:nth-child)', async ({ page }) => {
    // your line here
  });
  test('C8. the LAST link in the nav is "Contact" (:last-child)', async ({ page }) => {
    // your line here
  });
  test('C9. the first cell of the 3rd table row is "Ravi" (two nth-child)', async ({ page }) => {
    // your line here
  });
  test('C10. the FIRST 2 tags are "New" and "Popular" (formula, use an array)', async ({ page }) => {
    // your line here
  });
  test('C11. the tags at EVEN positions are "Popular" and "Popular items" (even)', async ({ page }) => {
    // your line here
  });
  test('C12. click the button in the row that has the text "Lena" (:has-text)', async ({ page }) => {
    // your line here

    await expect(page.locator('#result')).toHaveText('Edit Lena');
  });
});

// =====================================================================
test.describe('Day 7 (Dec 13): XPath part 1 (@attribute, text, contains, starts-with)', () => {
  test('X1. fill the input with placeholder "Enter last name" with "Rao" (@placeholder)', async ({ page }) => {
    // your line here

    await expect(page.locator('#last')).toHaveValue('Rao');
  });
  test('X2. the h2 with EXACT text "Profile" is visible (text()=)', async ({ page }) => {
    // your line here
  });
  test('X3. the h2 that contains "Sett" is visible (contains)', async ({ page }) => {
    // your line here
  });
  test('X4. 2 list items START WITH "Pop" (starts-with)', async ({ page }) => {
    // your line here
  });
  test('X5. click the button with data-testid="save-btn" (@data-testid)', async ({ page }) => {
    // your line here

    await expect(page.locator('#result')).toHaveText('Saved');
  });
});

// =====================================================================
test.describe('Day 8 (Dec 14): XPath part 2 (axes, last, position)', () => {
  test('X6. Ravi\'s role cell is "Editor" (following-sibling)', async ({ page }) => {
    // your line here
  });
  test('X7. start from "Viewer", the name cell before it is "Lena" (preceding-sibling)', async ({ page }) => {
    // your line here
  });
  test('X8. click Lena\'s Edit button (parent::)', async ({ page }) => {
    // your line here

    await expect(page.locator('#result')).toHaveText('Edit Lena');
  });
  test('X9. the last tag is "Popular items" (last())', async ({ page }) => {
    // your line here
  });
  test('X10. the 2nd last tag is "Sale" (last()-1)', async ({ page }) => {
    // your line here
  });
  test('X11. the first 2 tags are "New" and "Popular" (position(), use an array)', async ({ page }) => {
    // your line here
  });
});

// =====================================================================
test.describe('Day 9 (Dec 15): filter + chaining + indexing', () => {
  test('F1. click Ravi\'s Edit button (row + filter)', async ({ page }) => {
    // your line here

    await expect(page.locator('#result')).toHaveText('Edit Ravi');
  });
  test('F2. 2 list items contain "Popular" (listitem + filter)', async ({ page }) => {
    // your line here
  });
  test('F3. click "Contact" INSIDE the navigation (chaining)', async ({ page }) => {
    // your line here

    await expect(page.locator('#result')).toHaveText('Contact clicked');
  });
  test('F4. 3 rows have a button inside (filter has)', async ({ page }) => {
    // your line here
  });
  test('I1. the first list item is "New" (.first())', async ({ page }) => {
    // your line here
  });
  test('I2. the 3rd list item is "Sale" (.nth())', async ({ page }) => {
    // your line here
  });
  test('I3. the 2nd last list item is "Sale" (.nth() with a negative number)', async ({ page }) => {
    // your line here
  });
  test('I4. the first ROW of the table contains "Name" (header row!)', async ({ page }) => {
    // your line here
  });
});
