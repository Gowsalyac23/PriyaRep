import { test } from '@playwright/test'

test('Find the minimum price', async ({ page }) => {
    await page.goto("https://www.myntra.com");
    await page.waitForTimeout(3000);
    await page.locator("//a[text()='Kids']").first().hover();
    await page.locator('//a[@data-reactid="345"]').click();
    await page.waitForTimeout(2000);
    const productPrice = await page.locator('//li[@class="product-base"]//descendant::div[@class="product-price"]//descendant::span[@class="product-discountedPrice"]').allTextContents();
    
    const prodCount =productPrice.length;
    console.log(productPrice);

    const totPrices = productPrice.map(p => Number(p.replace("Rs. ", "")));
    console.log(totPrices);
    
    console.log(prodCount);
    const minPrice = Math.min(...totPrices);
    console.log("Minimum price is:", minPrice);
});


