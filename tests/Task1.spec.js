import {test} from '@playwright/test'
test('Launch the url', async ({page}) => {
    await page.goto("https://www.amazon.com");
    await page.fill("#twotabsearchtextbox","iphone");
    await page.waitForTimeout(2000);
    await page.click("#nav-search-submit-button");
    await page.waitForTimeout(3000);
    // await page.click("#a-autoid-0-announce");
    // await page.waitForTimeout(2000);
    // await page.click("#s-result-sort-select_1");
    // await page.waitForTimeout(2000);
    await page.click("//span[contains(text(),iPhone 17 512 GB:)]");
    await page.waitForTimeout(2000);
        
});