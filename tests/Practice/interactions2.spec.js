import { test, expect } from '@playwright/test';

/*
  ELEMENT INTERACTIONS, part 2: Input handling + Textbox interactions
  Write your line(s) under "// your line here". Some tests already have a check after the gap.
  Run:  npx playwright test interactions2 --project=chromium --retries=0
*/

const html = `
<h1>Input practice</h1>

<label for="user">Username</label>
<input id="user" type="text">

<label for="pass">Password</label>
<input id="pass" type="password">

<label for="age">Age</label>
<input id="age" type="number">

<label for="dob">Date of birth</label>
<input id="dob" type="date">

<label for="notes">Notes</label>
<textarea id="notes"></textarea>

<label for="city">City</label>
<input id="city" type="text" value="Old text">

<label for="code">Customer code</label>
<input id="code" type="text" value="CUST-001" readonly>

<label for="zip">Zip code (max 5)</label>
<input id="zip" type="text" maxlength="5">

<form id="searchForm" onsubmit="event.preventDefault(); show('Submitted: ' + document.getElementById('search').value)">
  <label for="search">Search</label>
  <input id="search" type="text">
</form>
<p id="keys">Keys pressed: 0</p>

<p id="result"></p>

<script>
  let count = 0;
  function show(text) { document.getElementById('result').textContent = text; }
  document.getElementById('search').addEventListener('keydown', () => {
    count++;
    document.getElementById('keys').textContent = 'Keys pressed: ' + count;
  });
</script>
`;

test.beforeEach(async ({ page }) => {
  await page.setContent(html);
});

// ---------------- INPUT HANDLING ----------------

test('T1. fill Username with "Admin"', async ({ page }) => {
  // your line here
  await page.getByLabel('Username').fill("Admin");
  await expect(page.getByLabel('Username')).toHaveValue('Admin');
});

test('T2. fill Password with "admin123", then CHECK its value (write both lines)', async ({ page }) => {
  // your line here (fill)
   await page.getByLabel('Password').fill("admin123");
  // your line here (check)
  await expect(page.getByLabel('Password')).toHaveValue('admin123');
});

test('T3. fill Age with 25, then check its value', async ({ page }) => {
  // your line here (fill)
await page.getByLabel('Age').fill('25');
  // your line here (check)
  await expect(page.getByLabel('Age')).toHaveValue('25');
});

test('T4. fill Date of birth with 16 December 2026 (date format from the lesson)', async ({ page }) => {
  // your line here
await page.getByLabel("Date of birth").fill("2026-12-16");
  await expect(page.getByLabel('Date of birth')).toHaveValue('2026-12-16');
});

test('T5. fill Notes with TWO lines: "Line 1" and "Line 2"', async ({ page }) => {
  // your line here
   await page.getByLabel("Notes").fill("Line 1\nLine 2");
  await expect(page.getByLabel('Notes')).toHaveValue('Line 1\nLine 2');
});

test('T6. read the value of City into a const, print it, then CLEAR the field and check it is empty', async ({ page }) => {
  // your line here (read into a const)
const cityValue= await page.getByLabel("City").inputValue();
  // your line here (console.log it)
  console.log(cityValue);
  // your line here (clear)
  await page.getByLabel("City").clear();
  // your line here (check it is empty)
   await expect(page.getByLabel("City")).toHaveValue('');
});

test('T7. Customer code is readonly: check that it is NOT editable', async ({ page }) => {
  // your line here
  await expect(page.getByLabel("Customer code")).not.toBeEditable();
});

// ---------------- TEXTBOX INTERACTIONS ----------------

test('T8. fill Zip code with "1234567" — what does the field keep? Write the check', async ({ page }) => {
  // your line here (fill)
await page.getByLabel("Zip code (max 5)").fill("1234567");
  // your line here (check: what value is left? run it and read Received)
  await expect(page.getByLabel("Zip code (max 5)")).toHaveValue('12345');
});

test('T9. FILL Search with "play" — how many keys are pressed?', async ({ page }) => {
  // your line here
await page.getByLabel("Search").fill("play");
  await expect(page.locator('#keys')).toHaveText('Keys pressed: 0');
});

test('T10. TYPE Search "play" key by key (pressSequentially) — how many keys now?', async ({ page }) => {
  // your line here
await page.getByLabel("Search").pressSequentially('play');
  await expect(page.locator('#keys')).toHaveText('Keys pressed: 4');
});

test('T11. fill Search with "playwright", then press Enter to submit', async ({ page }) => {
  // your line here (fill)
await page.getByLabel("Search").fill("playwright");
  // your line here (press Enter)
await page.getByLabel("Search").press('Enter');
  await expect(page.locator('#result')).toHaveText('Submitted: playwright');
});
