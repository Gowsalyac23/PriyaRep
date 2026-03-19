
import { test } from '@playwright/test';

test('Handling alerts', async ({ page }) => {

  await page.goto('https://demoqa.com/alerts/');

  page.on('dialog', async dialog => {
    const mess =console.log(dialog.message());
    console.log(mess);
    
    await dialog.accept();
  });

  await page.click('#alertButton');

});