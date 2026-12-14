import type {Page} from '@playwright/test';

export class Action {
    constructor(private readonly page: Page){}

    async openLoginPage(): Promise<void>{
     await this.page.setContent(`
      <h1>ST Login</h1>
      <input id="username" placeholder="Username" />
      <input id="password" type="password" placeholder="Password" />
      <button id="submit">Login</button>
      <p id="result"></p>
    `);
  }
 
  async enterCredentials(username : string, password : string): Promise<void>{
    await this.page.fill('#username', username);
    await this.page.fill('#password', password);
  }

  async submit():Promise<void>{
    await this.page.click('#submit');
  }
}