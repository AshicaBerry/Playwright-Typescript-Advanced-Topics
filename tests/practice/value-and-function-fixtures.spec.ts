import { test, expect } from '../../src/support/fixtures';

test.describe('Value and function fixtures', () => {
  test('uses a value fixture', async ({ newCustomerWithPin }) => {
    expect(newCustomerWithPin.crn).toContain('PIN');
    expect(newCustomerWithPin.password).toBeTruthy();
  });

  test('uses a function fixture to create customers when needed', async ({
    customerSetup,
  }) => {
    const primaryCustomer = await customerSetup('primary', { withPin: true });
    const secondaryCustomer = await customerSetup('secondary', {
      withPin: false,
    });

    expect(primaryCustomer.crn).toBe('primary-PIN');
    expect(primaryCustomer.password).toBe('password-primary');
    expect(secondaryCustomer.crn).toBe('secondary-NO-PIN');
  });

  test('creates a customer only on a conditional path', async ({
    customerSetup,
  }) => {
    const createPremiumCustomer = true;
    let premiumCustomer;

    if (createPremiumCustomer) {
      premiumCustomer = await customerSetup('premium', { withPin: true });
    }

    expect(premiumCustomer?.crn).toBe('premium-PIN');
  });
});
