import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AdminPage extends BasePage {
    private readonly addAdminButton: Locator = this.page.getByRole('button', { name: 'Add' })
    private readonly recordsCountLabel: Locator = this.page.locator('span.oxd-text').filter({ hasText: /Record/i }).first();
    private readonly userRoleDDL: Locator = this.page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first();
    private readonly statusDDL: Locator = this.page.locator('.oxd-input-group', { hasText: 'Status' }).locator('.oxd-select-wrapper');
    private readonly employeeNameDDL: Locator = this.page.getByRole('textbox', { name: 'Type for hints...' });
    private readonly passwordField: Locator = this.page.getByRole('textbox').nth(3);
    private readonly confirmPasswordField: Locator = this.page.getByRole('textbox').nth(4);
    private readonly userNameField: Locator = this.page.getByRole('textbox').nth(2);
    private readonly saveButton: Locator = this.page.getByRole('button', { name: 'Save' });
    private readonly userNameSearch: Locator = this.page.locator('.oxd-input-group', { hasText: 'Username' }).locator('input');
    private readonly searchButton: Locator = this.page.getByRole('button', { name: 'Search' });
    private readonly spinner: Locator = this.page.locator(".oxd-loading-spinner");
    constructor(page: Page) {
        super(page);
    }

    async clickAddAdminButton() {
        await this.action.click(this.addAdminButton);
    }

    async fillAdminFormAndSave(fullName: string) {
        await this.selectRole("Admin");
        await this.selectStatus("Enabled");
        await this.enterEmployeeName(fullName);
        await this.chooseFirstEmployee(fullName);
        const password = "Mohamed2209@";
        await this.enterPassword(password);
        await this.enterConfirmPassword(password);
        await this.enterUserName(fullName);
        await this.clickSaveButton();
    }

    async getCountOfCurrentRecords() {
        const text = await this.action.getData(this.recordsCountLabel);
        if (!text || text.includes("No Records Found")) {
            return 0;
        }
        const recordCount = Number(text.match(/\((\d+)\)/)?.[1] ?? 0);
        return recordCount;

    }
    async selectRole(role: string) {
        await this.action.click(this.userRoleDDL);
        await this.page.getByRole('option', { name: role }).click();
    }
    async selectStatus(status: string) {
        await this.action.click(this.statusDDL);
        await this.page.getByRole('option', { name: status }).click();
    }
    async enterEmployeeName(name: string) {
        await this.action.type(this.employeeNameDDL, name);
    }
    async enterPassword(password: string) {
        await this.action.type(this.passwordField, password);
    }
    async enterConfirmPassword(password: string) {
        await this.action.type(this.confirmPasswordField, password);
    }
    async enterUserName(username: string) {
        await this.action.type(this.userNameField, username);
    }

    async clickSaveButton() {
        await this.action.click(this.saveButton);
        await this.page.waitForURL('**/admin/viewSystemUsers**');
        await this.waitUntilSpinnerDisappears();
    }
    async chooseFirstEmployee(fullName: string) {
        await this.page.getByRole('option', { name: fullName }).first().click();
    }
    async searchByUserName(username: string) {
        await this.action.type(this.userNameSearch, username);
        await this.clickSearchButton();

    }
    async clickSearchButton() {
        const responsePromise = this.page.waitForResponse(response =>
            response.url().includes('/admin/users') && response.status() === 200
        );
        await this.action.click(this.searchButton);
        await responsePromise;
        await this.waitUntilSpinnerDisappears();
    }
    async deleteUser(number: number) {
        await this.waitUntilSpinnerDisappears();
        await this.action.click(this.page.locator('div.oxd-table-cell-actions').locator('button').nth(number - 1));
        await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
        await this.waitUntilSpinnerDisappears();
    }
    async waitUntilSpinnerDisappears() {
        await this.spinner.waitFor({ state: "hidden" });
    }
}