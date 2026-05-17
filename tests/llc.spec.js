const {test , expect} = require('@playwright/test')

test('Playwright special locator',async({page})=>
{
 await page.goto("https://rahulshettyacademy.com/angularpractice/");
 await page.getByLabel("Check me out if you Love IceCreams!").click();
 await page.getByLabel("Employed").check();
 await page.getByLabel("Gender").selectOption("Male");
}

)