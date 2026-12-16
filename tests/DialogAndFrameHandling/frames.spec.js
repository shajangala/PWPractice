//Frames - An iframe is a webpage inside another webpage
import {test,expect} from '@playwright/test';

test('Frame1',async({page})=>
{
    await page.goto('https://demoqa.com/frames');
    const frame=page.frameLocator('#frame1');
    await expect(frame.locator('#sampleHeading')).toHaveText('This is a sample page');
});

test('Frame2',async({page})=>
{
     await page.goto('https://demoqa.com/frames');
     const fr=page.frameLocator('#frame2');
     await expect(fr.locator('#sampleHeading')).toHaveText('This is a sample page');
     const framesArray=page.frames();
     expect(framesArray.length).toBeGreaterThanOrEqual(3);
     
});

test('Nested Frames',async({page})=>
{
     await page.goto('https://demoqa.com/nestedframes');
     const Nframes=page.frameLocator('#frame1');
     await expect(Nframes.locator('body')).toHaveText('Parent frame');
     await expect(Nframes.frameLocator('iframe').locator('body')).toHaveText('Child Iframe');
});

test('Nested Frames1',async({page})=>
{
      await page.goto('https://the-internet.herokuapp.com/nested_frames');
      const frame1=page.frameLocator('frame[name="frame-top"]');
      const frameMiddle=frame1.frameLocator('frame[name="frame-middle"]');
      await expect(frameMiddle.locator('#content')).toHaveText('MIDDLE');
      const frameBottom=page.frameLocator('frame[name="frame-bottom"]');
      await expect(frameBottom.locator('body')).toHaveText('BOTTOM');
});