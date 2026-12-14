import {test as base} from '@playwright/test';
import { Action} from './action';
import { Check } from './check';

type PracticeFixtures = {
    action : Action;
    check : Check;
    navigateToSTLoginPage : ()=> Promise<void>;
    navigateToPublicPage: ()=> Promise<void>;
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
    }
});

export { expect} from '@playwright/test';