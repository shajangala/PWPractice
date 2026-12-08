import { test, expect } from '@playwright/test';

/*
  ELEMENT INTERACTIONS, part 1: Basic element interactions
  Write your line under "// your line here". Some tests already have a check after the gap.
  Run:  npx playwright test interactions1 --project=chromium --retries=0
*/

const html = `
<h1>Interactions</h1>

<button id="hello" onclick="show('Hello!')">Say hello</button>

<button id="save" disabled onclick="show('Saved')">Save</button>

<button id="double" ondblclick="show('Double clicked')">Double me</button>

<button id="hover" onmouseover="document.getElementById('tip').style.display='block'">Hover me</button>
<span id="tip" style="display:none">I am a tooltip</span>

<div id="overlay" style="position:fixed; inset:0; background:rgba(0,0,0,0.4)">Loading…</div>
<button id="delete" onclick="show('Deleted')">Delete</button>

<button id="secret" style="display:none" onclick="show('Secret')">Secret</button>

<p id="result"></p>

<script>
  function show(text) { document.getElementById('result').textContent = text; }
  setTimeout(() => { document.getElementById('save').disabled = false; }, 2000);
  setTimeout(() => { document.getElementById('overlay').remove(); }, 3000);
</script>
`;

test.beforeEach(async ({ page }) => {
  await page.setContent(html);
});

test('P1. click the "Say hello" button', async ({ page }) => {
  // your line here
  await page.getByRole('button',{name:"Say hello"}).click();
  await expect(page.locator('#result')).toHaveText('Hello!');
});

test('P2. click "Save" (it is DISABLED for the first 2 seconds)', async ({ page }) => {
  // your line here
  await expect(page.getByRole('button',{name:"Save"})).toBeEnabled();
  await expect(page.locator('#result')).toHaveText('Saved');
});

test('P3. DOUBLE click the "Double me" button', async ({ page }) => {
  // your line here
  await page.getByRole('button',{name:'Double me'}).dblclick();
  await expect(page.locator('#result')).toHaveText('Double clicked');
});

test('P4. hover over "Hover me", then check the tooltip "I am a tooltip" is visible', async ({ page }) => {
  // your line here (hover)
 // await page.locator('#hover').hover();
 await page.getByRole('button',{name:'Hover me'}).hover();
  // your line here (check the tooltip is visible)
  await expect(page.locator('#tip')).toBeVisible();
});

test('P5. click "Delete" (an overlay COVERS the page for the first 3 seconds)', async ({ page }) => {
  // your line here
   await page.getByRole('button',{name:'Delete'}).click();
  await expect(page.locator('#result')).toHaveText('Deleted');
});

/*
  P6 is an EXPERIMENT: this test is SUPPOSED to fail.
  1. Click the hidden "Secret" button using page.locator('#secret') and the option { timeout: 3000 }.
  2. Run only P6:  npx playwright test interactions1 -g "P6" --project=chromium --retries=0
  3. Read the "Call log" in the error. Write below, in your own words, WHY it failed.
  4. Then put // in front of your line so the file passes again.
*/
test('P6. EXPERIMENT: click the hidden "Secret" button', async ({ page }) => {
  // your line here
   await page.locator('//button[@id="secret"]').click({timeout:3000});
  // WHY it failed:
  // This overlay will show after 3 seconds so we have to add timeout
});
