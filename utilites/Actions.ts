import { Locator } from "@playwright/test";

export class Actions {
    async type(locator: Locator, value: string) {
        await locator.pressSequentially(value, { delay: 100 });
    }
    async click(locator: Locator) {
        await locator.click();
    }
    async getData(locator: Locator) {
        return await locator.textContent();
    }

}