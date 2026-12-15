import {test as base} from '@playwright/test';
import { Action} from './action';
import { Check } from './check';

type PracticeFixtures = {
    action : Action;
    check : Check;
    navigateToSTLoginPage : ()=> Promise<void>;
    navigateToPublicPage: ()=> Promise<void>;
    newCustomerWithPin: Customer;
    customerSetup: (
        identifier: string,
        options: { withPin: boolean },
    ) => Promise<Customer>;
};

type Customer = {
    crn: string;
    password: string;
};

const createCustomer = async (
    identifier: string,
    options: { withPin: boolean },
): Promise<Customer> => {
    return {
        crn: `${identifier}-${options.withPin ? 'PIN' : 'NO-PIN'}`,
        password: `password-${identifier}`,
    };
};

/**
 * Playwright creates action and check because navigateToSTLoginPage declares that they are dependencies.
 */
export const test = base.extend<PracticeFixtures>({
    action : async ({page}, use)=>{
        console.log('Action fixture setup');
        await use(new Action(page));
        console.log('Action fixture teardown');
    },

    check : async ({page}, use)=>{
        console.log('Check fixture setup');
        await use(new Check(page));
    },

    navigateToSTLoginPage: async({action, check}, use)=>{
          console.log('Navigation fixture setup');
        await use(async()=>{
            await action.openLoginPage();
            await check.loginHeadingIsVisible();
        });
         console.log('Navigation fixture teardown');
    },
    navigateToPublicPage: async({page}, use)=>{
        console.log('Public page navigation fixture setup');
        await use(async ()=>{
        await page.setContent('<h1>Public Policy</h1>');      
      });
    },

    // Value fixture: create one customer while Playwright initializes the fixture.
    newCustomerWithPin: async ({}, use) => {
        console.log('Value fixture setup');
        const customer = await createCustomer('9-digit-customer', { withPin: true });
        await use({
            crn: customer.crn,
            password: customer.password,
        });
        console.log('Value fixture teardown');
    },

    // Function fixture: expose a factory; the test creates customers when it calls it.
    customerSetup: async ({}, use) => {
        console.log('Function fixture setup');
        await use((identifier, options) =>
            createCustomer(identifier, options)
        );
        console.log('Function fixture teardown');
    }
});

export { expect} from '@playwright/test';