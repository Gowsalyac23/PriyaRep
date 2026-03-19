import { test } from '@playwright/test'

test('Launch the url', async ({ page }) => {

    await page.goto("https://www.myntra.com");
    await page.locator("//a[text()='Kids']").first().hover();
    await page.locator('//a[@data-reactid="345"]').click();
    await page.waitForTimeout(2000);
    const products = page.locator('//li[@class="product-base"]');
    const productCount = await products.count();
    console.log(productCount);
    await page.waitForTimeout(1000);

});

