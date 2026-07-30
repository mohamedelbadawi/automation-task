

import { test, expect } from '../fixtures/objectsFixture';
test('Verify user can login and create a new admin user', async ({ loginPage, homePage, adminPage, employeesPage }) => {
  test.setTimeout(200000);

  await loginPage.goto("/");
  await loginPage.loginWithCred("Admin", "admin123");

  await homePage.clickEmployeesTab();

  await employeesPage.clickAddEmployeeButton();

  const fullName = await employeesPage.fillEmployeeFormAndSave();

  await employeesPage.waitForPersonalDetailsSection();

  await homePage.clickAdminTab();

  const count = await adminPage.getCountOfCurrentRecords();

  await adminPage.clickAddAdminButton()
  await adminPage.fillAdminFormAndSave(fullName);

  const newCount = await adminPage.getCountOfCurrentRecords();

  await adminPage.searchByUserName(fullName);

  expect(newCount).toBeGreaterThan(count);
  const recordsFound = await adminPage.getCountOfCurrentRecords();

  expect(recordsFound).toBe(1);

  await adminPage.deleteUser(1);

  const deletedRecords = await adminPage.getCountOfCurrentRecords();

  expect(deletedRecords).toBe(0);



});

test.describe('Candidate API Tests', () => {
  test.describe.configure({ mode: 'serial' });
  let candidateId: number;

  test('Add Candidate via API', async ({ loginPage, candidatesPage }) => {
    await loginPage.goto("/");
    await loginPage.loginWithCred("Admin", "admin123");

    candidateId = await candidatesPage.addCandidateViaApi();
    expect(candidateId).toBeTruthy();
  });

  test('Delete Candidate via API', async ({ loginPage, candidatesPage }) => {
    await loginPage.goto("/");
    await loginPage.loginWithCred("Admin", "admin123");

    if (!candidateId) {
      candidateId = await candidatesPage.addCandidateViaApi();
    }

    await candidatesPage.deleteCandidateViaApi(candidateId);
  });
});
