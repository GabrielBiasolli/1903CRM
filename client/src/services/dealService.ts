import type { Deal, DealWithRelations, Company, DealStage, Contact } from "../types/crm";
import { delay } from "./delay";
import { placeDeal } from "../utils/placeDeal";
import dealsData from "../mocks/deals.json";
import companyData from "../mocks/companies.json";
import contactData from "../mocks/contacts.json";

const MOCK_LATENCY_MS = 400;
let deals: Deal[] = dealsData.map((deal) => {
    if (!isDealStage(deal.stage)) {
        throw new Error(`Invalid deal stage for deal id ${deal.id}`);
    }
    return { ...deal, stage: deal.stage };
});
const companies: Company[] = companyData;
const contacts: Contact[] = contactData;

function isDealStage(value: string): value is DealStage {
    return ["lead", "contact", "proposal", "won", "lost"].includes(value);
}

function withRelations(deal: Deal): DealWithRelations {
    const company = companies.find((c) => c.id === deal.company_id);
    const contact = contacts.find((c) => c.id === deal.contact_id);
    if (!company || !contact) {
        throw new Error(`Company or contact not found for deal id ${deal.id}`);
    }
    return { ...deal, company, contact };
}

export async function listDeals(): Promise<DealWithRelations[]> {
    await delay(MOCK_LATENCY_MS);
    return deals.map(withRelations);
}

export async function moveDeal(
    dealId: number,
    newStage: DealStage,
    beforeDealId: number | null,
): Promise<DealWithRelations> {
    await delay(MOCK_LATENCY_MS);
    if (!isDealStage(newStage)) {
        throw new Error(`Invalid deal stage ${newStage}`);
    }
    if (!deals.some((deal) => deal.id === dealId)) {
        throw new Error(`Deal not found for id ${dealId}`);
    }
    deals = placeDeal(deals, dealId, newStage, beforeDealId);
    return withRelations(deals.find((deal) => deal.id === dealId)!);
}

export async function updateDealStage(
    dealId: number,
    newStage: DealStage,
): Promise<DealWithRelations> {
    await delay(MOCK_LATENCY_MS);
    const dealIndex = deals.findIndex((deal) => deal.id === dealId);
    if (dealIndex === -1) {
        throw new Error(`Deal not found for id ${dealId}`);
    }
    deals[dealIndex].stage = newStage;
    return withRelations(deals[dealIndex]);
}
