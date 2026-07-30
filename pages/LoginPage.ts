import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {

    private username: Locator = this.page.getByRole('textbox', { name: 'username' });
    private password: Locator = this.page.getByRole('textbox', { name: 'password' });
    private loginBtn: Locator = this.page.getByRole('button', { name: 'Login' });

    async loginWithCred(username: string, password: string) {
        await this.action.type(this.username, username);
        await this.action.type(this.password, password);
        await this.action.click(this.loginBtn);
        await this.page.waitForURL('**/dashboard/**');
    }



}
