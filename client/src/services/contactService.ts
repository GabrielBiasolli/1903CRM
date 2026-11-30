import contactsData from '../mocks/contacts.json'
import companiesData from '../mocks/companies.json'
import type { Contact, Company, ContactWithCompany } from '../types/crm'
import { delay } from './delay'

const contacts: Contact[] = contactsData
const companies: Company[] = companiesData
const MOCK_LATENCY_MS = 400


export async function listContacts(): Promise<ContactWithCompany[]> {
    await delay(MOCK_LATENCY_MS);

    return contacts.map((contact) => {
        const company = companies.find((c) => c.id === contact.company_id)
        if (!company){
            throw new Error(`Company not found for contact id ${contact.id}`);
        }
        return {...contact, company};
    })
}