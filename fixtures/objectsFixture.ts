import { test as baseTest, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { AdminPage } from '../pages/AdminPage';
import { EmployeesPage } from '../pages/EmployeesPage';
import { CandidatesPage } from '../pages/CandidatesPage';

type Pages = {
    loginPage: LoginPage,
    homePage: HomePage,
    adminPage: AdminPage,
    employeesPage: EmployeesPage,
    candidatesPage: CandidatesPage,
}
export const test = baseTest.extend<Pages>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },
    adminPage: async ({ page }, use) => {
        const adminPage = new AdminPage(page);
        await use(adminPage);
    },
    employeesPage: async ({ page }, use) => {
        const employeesPage = new EmployeesPage(page);
        await use(employeesPage);
    },
    candidatesPage: async ({ page }, use) => {
        const candidatesPage = new CandidatesPage(page);
        await use(candidatesPage);
    },
});
export { expect };