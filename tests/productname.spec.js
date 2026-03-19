import { test } from '@playwright/test';

test.only('Find the minimum price', async ({ page }) => {
    await page.goto("https://www.myntra.com");
    await page.locator("//a[text()='Kids']").first().hover();
    await page.locator('//a[@data-reactid="345"]').click();
    await page.waitForTimeout(2000);
    const productPrice = await page.locator("//li[@class='product-base']//descendant::span[@class='product-discountedPrice']").allTextContents();
    const productBrand = await page.locator('//h3[@class="product-brand"]').allTextContents();
    ////li[@class="product-base"]//descendant::span[@class="product-discountedPrice"]//ancestor::div[@class="product-productMetaInfo"]//h3
    const totPrices = productPrice.map(p => Number(p.replace("Rs. ", "")));
    const minPrice = Math.min(...totPrices);
    const minIndex = totPrices.indexOf(minPrice);

    console.log("Minimum price is:", minPrice);
    console.log("Brand name:", productBrand[minIndex]);
    
});