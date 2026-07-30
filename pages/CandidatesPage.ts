import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { getRandomNumber, getRandomString } from "../utilites/helper";

export interface CandidateData {
    firstName: string;
    middleName: string;
    lastName: string;
    email: string;
    contactNumber: string;
    keywords: string;
    comment: string;
    dateOfApplication: string;
    consentToKeepData: boolean;
    vacancyId: number;
}

export class CandidatesPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async addCandidateViaApi(data?: Partial<CandidateData>): Promise<number> {
        const firstName = getRandomString(6);
        const middleName = getRandomString(6);
        const lastName = getRandomString(6);
        const comment = getRandomString(50);
        const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@test.com`;

        const candidatePayload: CandidateData = {
            firstName: firstName,
            middleName: middleName,
            lastName: lastName,
            email: email,
            contactNumber: getRandomNumber(1000000000, 9999999999).toString(),
            keywords: `${firstName} ${lastName}`,
            comment: getRandomString(50),
            dateOfApplication: "2026-07-30",
            consentToKeepData: false,
            vacancyId: 3,
            ...data
        };

        const response = await this.page.request.post('/web/index.php/api/v2/recruitment/candidates', {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            data: candidatePayload
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.data).toHaveProperty('id');
        return body.data.id;
    }

    async deleteCandidateViaApi(candidateId: number): Promise<void> {
        const response = await this.page.request.delete('/web/index.php/api/v2/recruitment/candidates', {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            data: {
                ids: [candidateId]
            }
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.data).toContain(candidateId.toString());
    }
}
