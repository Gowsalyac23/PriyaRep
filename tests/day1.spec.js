import {test} from '@playwright/test'
import path from 'path';

test('Launch the url', async ({page}) => {
    await page.goto("https://www.facebook.com");
});

test('Get the url', async ({page}) => {
    await page.goto("https://www.facebook.com")
    console.log(await page.url());
    console.log(await page.title());
});

test('Get the screenshot', async ({page}) => {
    await page.goto("https://www.amazon.com")
    let img = await page.screenshot({path : "file.png"});
    await page.waitForTimeout(3000);
    await page.waitForLoadState();
    await page.close();
});