
/* 
 Checkbox- There will be many options to choose we can select more than one option.
 Example-Hobbies(Dancing,Cooking,Singing,Drawing) we can choose more than one option
 Radio - There will few options under one name among them we can choose only one.
 Example- Gender(Male,Female) we can choose only one option.
 */
 import {test,expect} from '@playwright/test';
 test('Checkbox learning',async({page}) => {
   await page.goto('https://the-internet.herokuapp.com/checkboxes');
   await expect(page.getByRole('checkbox').first()).not.toBeChecked();
   // check() - It checks the checkbox even if it is checked, doesn't throw an error.
   await page.getByRole('checkbox').nth(0).check();
   // toBeChecked()& .not.toBeChecked() - is a assertion type checkes until it becomes true or timeouts
   await expect(page.getByRole('checkbox').nth(0)).toBeChecked();
   // uncheck() - It unchecks the checkbox if it already unticked does nothing but on radio button it fails.
   await page.getByRole('checkbox').nth(0).uncheck();
   //setChecked() - It does both checks and unchecks the checkbox. true -checked false-unchecked
   await page.getByRole('checkbox').nth(0).setChecked(true);
   await page.getByRole('checkbox').nth(1).setChecked(false);
   //click() - Just clicks unticked->ticked ticked->unticked
   await page.getByRole('checkbox').nth(1).click();
   //isChecked- Reads the state once with no waiting 
   const state1=await page.getByRole('checkbox').nth(0).isChecked();
   console.log(state1);
 });
 test('Radio button learning', async({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('radio',{name:'Male',exact:true}).click();
  const radio1= await page.getByRole('radio',{name:'Male',exact:true}).isChecked();
  console.log(radio1);
  await page.getByLabel('Female').check();
  const radio2= await page.getByLabel('Female').isChecked();
  console.log(radio2);
  await page.getByLabel('Male',{exact:true}).click();
  await expect(page.getByLabel('Male',{exact:true})).toBeChecked();
 // await page.getByRole('radio',{name:'Male',exact:true}).uncheck();
});


