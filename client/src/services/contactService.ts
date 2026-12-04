import contactsData from "../mocks/contacts.json";
import companiesData from "../mocks/companies.json";
import type { Contact, Company, ContactWithCompany } from "../types/crm";
import { delay } from "./delay";

const contacts: Contact[] = contactsData;
const companies: Company[] = companiesData;
const MOCK_LATENCY_MS = 400;
let contactIdCounter = contacts.length + 1;

function withCompany(contact: Contact): ContactWithCompany {
    const company = companies.find((c) => c.id === contact.company_id);
    if (!company) {
        throw new Error(`Company not found for contact id ${contact.id}`);
    }
    return { ...contact, company };
}

export async function listContacts(): Promise<ContactWithCompany[]> {
    await delay(MOCK_LATENCY_MS);
    return contacts.map(withCompany);
}

export async function updateContactNotes(id: number, notes: string): Promise<ContactWithCompany> {
    await delay(MOCK_LATENCY_MS);
    const contact = contacts.find((c) => c.id === id);
    if (!contact) {
        throw new Error(`Contact ${id} not found`);
    }
    contact.notes = notes;
    return withCompany(contact);
}

export async function getContactById(id: number): Promise<ContactWithCompany> {
    await delay(MOCK_LATENCY_MS);
    const contact = contacts.find((c) => c.id === id);
    if (!contact) {
        throw new Error(`Contact ${id} not found`);
    }
    return withCompany(contact);
}

function assertValidContact(contact: Omit<Contact, "id" | "notes">): void {
    const companyExists = companies.some((c) => c.id === contact.company_id);

    if (contact.name.trim() === "") {
        throw new Error("Contact name cannot be empty");
    }
    if (!companyExists) {
        throw new Error("Contact company not found");
    }
    if (contact.role.trim() === "") {
        throw new Error("Contact role cannot be empty");
    }
    if (contact.email.trim() === "") {
        throw new Error("Contact email cannot be empty");
    }
    if (contact.phone.trim() === "") {
        throw new Error("Contact phone cannot be empty");
    }
}

export async function createContact(
    contact: Omit<Contact, "id" | "notes">,
): Promise<ContactWithCompany> {
    await delay(MOCK_LATENCY_MS);
    assertValidContact(contact);
    const newContact: Contact = {
        ...contact,
        id: contactIdCounter,
        notes: "",
    };
    contacts.push(newContact);
    contactIdCounter++;

    return withCompany(newContact);
}
