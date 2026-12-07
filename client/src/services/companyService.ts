import companiesData from "../mocks/companies.json";
import contactsData from "../mocks/contacts.json";
import type { Company, CompanyWithContacts, Contact } from "../types/crm";
import { delay } from "./delay";

const companies: Company[] = companiesData;
const contacts: Contact[] = contactsData;

const MOCK_LATENCY_MS = 400;

export async function listCompanies(): Promise<Company[]> {
    await delay(MOCK_LATENCY_MS);
    return [...companies];
}

export async function getCompanyWithContacts(id: number): Promise<CompanyWithContacts> {
    await delay(MOCK_LATENCY_MS);

    const company = companies.find((c) => c.id === id);
    if (!company) {
        throw new Error(`Company ${id} not found`);
    }

    const companyContacts = contacts.filter((contact) => contact.company_id === id);

    return { ...company, contacts: companyContacts };
}

export async function updateCompanyNotes(id: number, notes: string): Promise<Company> {
    await delay(MOCK_LATENCY_MS);

    const companyIndex = companies.findIndex((c) => c.id === id);
    if (companyIndex === -1) {
        throw new Error(`Company ${id} not found`);
    }

    companies[companyIndex].notes = notes;
    return { ...companies[companyIndex] };
}

export async function createCompany(name: string, sector: string): Promise<Company> {
    await delay(MOCK_LATENCY_MS);
    const newCompany: Company = {
        id: Math.max(0, ...companies.map((c) => c.id)) + 1,
        name: name,
        sector: sector,
        address: "",
        notes: "",
    };
    companies.push(newCompany);
    return newCompany;
}
