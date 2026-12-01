import contactsData from '../mocks/contacts.json'
import companiesData from '../mocks/companies.json'
import type { Contact, Company, ContactWithCompany } from '../types/crm'
import { delay } from './delay'

const contacts: Contact[] = contactsData
const companies: Company[] = companiesData
const MOCK_LATENCY_MS = 400


function withCompany(contact: Contact): ContactWithCompany {
    const company = companies.find((c) => c.id === contact.company_id);
    if (!company){
        throw new Error(`Company not found for contact id ${contact.id}`);
    }
    return {...contact, company};
}


export async function listContacts(): Promise<ContactWithCompany[]> {
    await delay(MOCK_LATENCY_MS);
    return contacts.map(withCompany);
}


export async function updateContactNotes(id: number, notes: string): Promise<ContactWithCompany> {
    await delay(MOCK_LATENCY_MS)
    const contact = contacts.find((c) => c.id === id);
    if (!contact){
        throw new Error(`Contact ${id} not found`)
    }
    contact.notes = notes;
    return withCompany(contact);
}

export async function getContactById(id: number): Promise<ContactWithCompany> {
    await delay(MOCK_LATENCY_MS)
    const contact = contacts.find((c) => c.id === id);
    if (!contact){
        throw new Error(`Contact ${id} not found`)
    }
    return withCompany(contact);
}
