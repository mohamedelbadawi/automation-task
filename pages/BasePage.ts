import { Locator, Page } from "@playwright/test";
import { Actions } from "../utilites/Actions";

export class BasePage {

    readonly page: Page;
    readonly action: Actions;

    constructor(page: Page) {
        this.page = page;
        this.action = new Actions();
    }

    async goto(url: string) {
        await this.page.goto(url);
    }


}   