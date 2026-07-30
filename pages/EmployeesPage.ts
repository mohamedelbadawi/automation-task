import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { getRandomNumber, getRandomString } from "../utilites/helper";

export class EmployeesPage extends BasePage {
    private readonly addEmployeeButton: Locator = this.page.getByRole('button', { name: 'Add' });
    private readonly saveButton: Locator = this.page.getByRole('button', { name: 'Save' });
    private readonly firstName: Locator = this.page.getByRole('textbox', { name: 'First Name' });
    private readonly middleName: Locator = this.page.getByRole('textbox', { name: 'Middle Name' })
    private readonly lastName: Locator = this.page.getByRole('textbox', { name: 'Last Name' });
    private readonly employeeId: Locator = this.page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']")
    private readonly presonalDetailsSection: Locator = this.page.getByRole('heading', { name: 'Personal Details' })
    constructor(page: Page) {
        super(page);
    }

    async clickAddEmployeeButton() {
        await this.action.click(this.addEmployeeButton);
    }

    async fillEmployeeFormAndSave() {
        const firstName = getRandomString(5);
        const middleName = getRandomString(5);
        const lastName = getRandomString(5);
        const fullName = `${firstName} ${middleName} ${lastName}`;
        await this.action.type(this.firstName, firstName);
        await this.action.type(this.middleName, middleName);
        await this.action.type(this.lastName, lastName);
        await this.action.type(this.employeeId, getRandomNumber(10000, 99999).toString());
        await this.action.click(this.saveButton);
        return fullName;
    }

    async clickSaveButton() {
        await this.action.click(this.saveButton);
    }
    async waitForPersonalDetailsSection() {
        await this.presonalDetailsSection.waitFor({ state: "visible" });
    }
}