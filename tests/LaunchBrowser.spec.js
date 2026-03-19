import {test} from '@playwright/test'
test('Run in headed mode', async({page}) =>{
    await page.goto("https://www.facebook.com");
    await page.waitForTimeout(2000);
});
test('Record a video', async({browser}) =>{
    const context = await browser.newContext({
        recordVideo : {
            dir : 'Videos'
        }
    })
    let page = await context.newPage();
    await page.goto('https://www.facebook.com');
    await page.waitForTimeout(1000);
    await page.goto('https://www.amazon.com');
    await page.goBack();
    await page.reload();
    await page.goForward();
    await context.close(); 
});

test.only("Locate an elemet", async ({page}) => {
    await page.goto('https://www.instagram.com');
    await page.fill("[name='email']","Gowsalya");
    // await username.fill("Gowsalya");
    await page.waitForTimeout(2000);
    await page.fill("[name='pass']","Gows@18");
    await page.click("text=Log in");
});

