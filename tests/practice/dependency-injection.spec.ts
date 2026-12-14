import {test, expect} from '../../src/support/fixtures';

test.describe('Dependency Injection', ()=>{
    /**
     * The login test requests action, check, and navigateToSTLoginPage. In this test, Playwright creates Action and Check because navigateToSTLoginPage declares that they are dependencies.
     */
    test('login using injected fixtures', async({navigateToSTLoginPage})=>{
        await navigateToSTLoginPage();
    });

    test('login using injected fixtures with action and check', async({navigateToSTLoginPage, action, check})=>{
    await navigateToSTLoginPage();
    await action.enterCredentials(
      'test-user',
      'test-password',
    );
    await action.submit();
    await check.resultsIs(false);
    });

    /**
     * The public-page test requests neither login fixture. In this test, Playwright does not create Action or Check.
     */
    test('public page does not initialize login fixtures', async ({
    page,
    navigateToPublicPage,
  }) => {
    await navigateToPublicPage();

    await expect(
      page.getByRole('heading', { name: 'Public Policy' }),
    ).toBeVisible();
  });
})