import {test, expect} from '@playwright/test';
// import {default as test} from "node:test";
test('Clicking the image', async ({page}) =>{
    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(2000);
    await page.getByAltText('Up to 45% off | Laptops').click();
    await page.waitForTimeout(3000);
    await page.getByRole('link', { name: 'Sign in' }).click();
    await page.waitForTimeout(3000);
    await page.getByText('Mobiles').click();
});

test('Drop down', async({page}) =>{
    await page.goto('https://www.globalsqa.com/demo-site/select-dropdown-menu/')
    await page.waitForTimeout(3000);
    await page.selectOption("p > select", "United Kingdom");
    await page.selectOption("p > select", {index:23});
    await page.selectOption("p > select", {value:'NLD'});
    await page.waitForTimeout(2000);
})

test.only('Shadow dom', async({page})=>{
    await page.goto('https://shop.polymer-project.org/');
    // await page.getByText('Shop Now').first().click();
    await page.getByLabel('Men\'s Outerwear Shop Now').click();
    await page.waitForTimeout(3000);

})