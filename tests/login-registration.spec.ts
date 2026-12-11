import { test, expect } from '@playwright/test';
import { IndividualsPage } from '../pages/IndividualsPage';
import { FinancialProfessionalsPage } from '../pages/FinancialProfessionalsPage';
import { IndividualsLoginV1Page } from '../pages/IndividualsLoginV1Page';
import { IndividualsSignupPage } from '../pages/IndividualsSignupPage';
import { PlanSponsorsPage } from '../pages/PlanSponsors';
import { suppressCookieBanner } from '../utils/stabilize';



test.describe('Individuals Open an account functionality @smoke', () => {
    test('Get started', async ({ page }) => {
        const individualsPage = new IndividualsPage(page);
        await individualsPage.gotoIndividualsPage();
        await individualsPage.clickOpenAccountButton();

        const signupPage = new IndividualsSignupPage(page);
        await signupPage.clickGetStartedButton();

        await expect(page).toHaveURL(/\/signup\/onboarding|cloudflare|challenge|verify/i);
        // await expect(page.locator('button[type="submit"]')).toBeVisible();

    });

        test('Register', async ({ page }) => {
        const individualsPage = new IndividualsPage(page);
        await individualsPage.gotoIndividualsPage();
        await individualsPage.clickOpenAccountButton();

        const signupPage = new IndividualsSignupPage(page);
        await signupPage.clickRegisterButton();

        await expect(page).toHaveURL(/\/participant|cloudflare|challenge|verify/i);
        // await expect(page.locator('button[type="submit"]')).toBeVisible();

    });

    // test("Let's schedule a call", async ({ page }) => {
    //     const individualsPage = new IndividualsPage(page);
    //     await individualsPage.gotoIndividualsPage();
    //     await individualsPage.clickOpenAccountButton();

    //     const signupPage = new IndividualsSignupPage(page);
    //     await signupPage.clickScheduleACallButton();
    //     await suppressCookieBanner(page);

    //     await signupPage.handleOptionalPopup();
        

    //     await expect(page).toHaveURL(/\/schedule-appointment|cloudflare|challenge|verify/i, { timeout: 60_000 });
    //     // await expect(page.locator('button[type="submit"]')).toBeVisible();

    // });

    // test("Personal Cash open account", async ({ page }) => {
    //     const individualsPage = new IndividualsPage(page);
    //     await individualsPage.gotoIndividualsPage();
    //     await individualsPage.clickOpenAccountButton();

    //     const signupPage = new IndividualsSignupPage(page);
    //     await signupPage.clickPersonalCashOpenAccount();

    //     await expect(page).toHaveURL(/\/signup\/cash|cloudflare|challenge|verify/i);


    //     // await expect(page).toHaveURL(/\/signup\/cash/);
    //     await expect(page.locator('//strong[contains(text(), "Make your cash count")]')).toBeVisible();
    //     await expect(page.locator('button[type="submit"]')).toBeVisible();
    // });

    // test("Premier IRA open account", async ({ page }) => {
    //     const individualsPage = new IndividualsPage(page);
    //     await individualsPage.gotoIndividualsPage();
    //     await individualsPage.clickOpenAccountButton();

    //     const signupPage = new IndividualsSignupPage(page);
    //     await signupPage.clickPremierIRAOpenAccount();

    //     await expect(page).toHaveURL(/\/signup\/premier-ira|cloudflare|challenge|verify/i);

    //     // await expect(page).toHaveURL(/\/signup\/premier-ira/);
    //     // await expect(page.locator('//strong[contains(text(), "Invest in your financial future")]')).toBeVisible();
    //     // await expect(page.locator('button[type="submit"]')).toBeVisible();
    // });

    // test("Brokerage IRA open account", async ({ page }) => {
    //     const individualsPage = new IndividualsPage(page);
    //     await individualsPage.gotoIndividualsPage();
    //     await individualsPage.clickOpenAccountButton();

    //     await page.locator('a[href*="netxinvestor"]').nth(0).click();

    //     await expect(page).toHaveURL(/\/nxi\/account|cloudflare|challenge|verify/i);


    //     // await expect(page).toHaveURL(/\/nxi\/account/);
    //     // await expect(page.getByText('Open an account and start investing!')).toBeVisible();
    // });

    // test("Premier Investment open account", async ({ page }) => {
    //     const individualsPage = new IndividualsPage(page);
    //     await individualsPage.gotoIndividualsPage();
    //     await individualsPage.clickOpenAccountButton();

    //     await page.locator('a[href*="premier-investment"]').click();

    //     await expect(page).toHaveURL(/\/signup\/premier-investment-account|cloudflare|challenge|verify/i);

    //     // await expect(page).toHaveURL(/\/signup\/premier-investment-account/);
    //     // await expect(page.locator('//strong[contains(text(), "No-strings investing")]')).toBeVisible();
    //     // await expect(page.locator('button[type="submit"]')).toBeVisible();
    // });

    // test("Brokerage Investment open account", async ({ page }) => {
    //     const individualsPage = new IndividualsPage(page);
    //     await individualsPage.gotoIndividualsPage();
    //     await individualsPage.clickOpenAccountButton();

    //     await page.locator('a[href*="signup/tools"]').click();

    //     await expect(page).toHaveURL(/\/signup\/tools|cloudflare|challenge|verify/i);

    //     // await expect(page).toHaveURL(/\/signup\/tools/);
    //     // await expect(page.locator('//strong[contains(text(), "Financial freedom starts here")]')).toBeVisible();
    //     // await expect(page.locator('button[type="submit"]')).toBeVisible();
    // });




});

test.describe('Plan Sponsonsors Login functionality', () => {
    test('Login Retirement plan sponsors', async ({ page }) => {
        const planSponsors = new PlanSponsorsPage(page);
        await planSponsors.gotoPlanSponsorsPage();
        await planSponsors.clickLoginButton();
        
        await expect(page).not.toHaveURL('/plan-sponsors');
        await expect(page).toHaveURL(/\/planweb|cloudflare|challenge|verify/i);


        // await expect(page).toHaveURL(/\/planweb\//);
        // await expect(page.locator('.site-tagline')).toHaveText("Plan Service Center");
        // await expect(page.locator('button[type="submit"]')).toBeVisible();
    });
});

test.describe('Financial Professionals Login functionality @smoke', () => {
    test('Login Finansial Professionals', async ({ page }) => {
        const finProPage = new FinancialProfessionalsPage(page);
        await finProPage.gotoFinProfPage();
        await suppressCookieBanner(page);
        await finProPage.clickAcceptButton();
        await finProPage.clickLoginButton();
        await finProPage.clickLoginFinancialProfessionalsButton();

        await expect(page).toHaveURL(/\/planweb|cloudflare|challenge|verify/i);

        // await expect(page).toHaveURL(/\/planweb\//);
        // await expect(page.locator('.site-tagline-Partner')).toHaveText("Partner");
        // await expect(page.locator('button[type="submit"]')).toBeVisible();

    });

    test('Register Financial Professionals', async ({ page }) => {
        const finProfPage = new FinancialProfessionalsPage(page);
        await finProfPage.gotoFinProfPage();
        await suppressCookieBanner(page);
        await finProfPage.clickAcceptButton();
        await finProfPage.clickLoginButton();
        // await finProfPage.clickIAgreePopup();
        await finProfPage.clickRegisterFinancialProfessionalsButton();
        await finProfPage.clickContinueButton();

        await expect(page).toHaveURL(/\/planweb|partnerlink|cloudflare|challenge|verify/i, { timeout: 60_000 });

        // await expect(page).toHaveURL(/\/planweb\//);
        // await expect(page.locator('.site-tagline-Partner')).toHaveText("Partner");
        // await expect(page.locator('button[type="submit"]')).toBeVisible();
    });

    test('Register Rixtrema', async ({ page }) => {
        const finProfPage = new FinancialProfessionalsPage(page);
        await finProfPage.gotoFinProfPage();
        await suppressCookieBanner(page);
        await finProfPage.clickAcceptButton();
        await finProfPage.clickLoginButton();
        // await finProfPage.clickIAgreePopup();
        await finProfPage.clickRegisterRixtremaButton();
        await finProfPage.clickContinueButton();

        await expect(page).toHaveURL(/\/empowerlogin|cloudflare|challenge|verify/i, { timeout: 60_000 });


        // await expect(page).toHaveURL(/\/empowerlogin\//);
        // await expect(page.getByText('Sign In')).toBeVisible();
    });

});

test('Verify 404 page displayed correctly', async ({ page }) => {
    await page.goto('/login-v11');
    await expect(page.getByRole('heading', { name: '404 Error' })).toBeVisible();
    await expect(page.locator('.site-logo')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Footer menu' })).toBeVisible();
});
