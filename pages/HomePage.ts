import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {

    private readonly adminTab: Locator = this.page.getByRole('link', { name: 'Admin' });
    private readonly employeesTab: Locator = this.page.getByRole('link', { name: 'PIM' });
    constructor(page: Page) {
        super(page);
    }

    async clickAdminTab() {
        await this.action.click(this.adminTab);
    }
    async clickEmployeesTab() {
        await this.action.click(this.employeesTab);
    }



}