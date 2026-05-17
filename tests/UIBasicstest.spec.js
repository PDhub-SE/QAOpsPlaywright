const {test,expect} = require('@playwright/test');


test('First Playwright test', async({browser})=>
{
 const context = await browser.newContext();
 const page = await context.newPage();
 const username = page.locator("#username");
 const signIn = page.locator("#signInBtn")
 const cardTitle = page.locator(".card-body a");

 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 await page.locator("#username").fill("prayas");
 await page.locator("#password").fill("Learning@830$3mK2");
 await page.locator("#signInBtn").click();
 console.log(await page.locator("[style*='block']").textContent());
 await expect( page.locator("[style*='block']")).toContainText("Incorrect");
 await username.fill("");
 await username.fill("rahulshettyacademy");
 await signIn.click();
 //console.log(await cardTitle.first().textContent());
 //console.log(await cardTitle.nth(1).textContent());
 await cardTitle.first().waitFor();
 const allTitle =  await cardTitle.allTextContents();
 console.log(allTitle);


})

test('UI validation', async ({page})=>
{
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const userName = page.locator("#username");
  const passWord = page.locator("#password");
  const signIn = page.locator("#signInBtn");
  const documentLink = page.locator("[href*='documents-request']");
  const dropdown = page.locator("select.form-control");
  await dropdown.selectOption("consult");
  await page.locator(".checkmark").last().click();
  await expect(page.locator(".checkmark").last()).toBeChecked()
  await page.locator("#okayBtn").click();
  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked()

  //to check link is blinking or not 
  await expect(documentLink).toHaveAttribute("class","blinkingText");

});

test('switch to childpage',async({browser})=>
{
     const context = await browser.newContext();
     const page = await context.newPage();
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const documentLink = page.locator("[href*='documents-request']");
     const [newPage] = await Promise.all([

      context.waitForEvent('page'),
      documentLink.click(),
      ])
    const text = await newPage.locator(".im-para.red").textContent();
    console.log(text);
      
    

}
)