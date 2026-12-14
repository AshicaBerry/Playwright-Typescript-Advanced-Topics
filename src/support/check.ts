import {expect, type Page} from '@playwright/test';

export class Check{
    constructor( private readonly page: Page){}

    async loginHeadingIsVisible(): Promise<void>{
        await expect(this.page.getByRole('heading', {name : 'ST Login'})).toBeVisible();
    }

    async resultsIs(successful: boolean): Promise<void>{
        if(successful){
            await expect(this.page.locator('#result')).toHaveText('Login Successful');
        } else {
            await expect(this.page.locator('#result')).toHaveText('Login Failed');
        }
    }
}