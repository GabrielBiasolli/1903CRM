import contactsData from '../mocks/contacts.json'
import type { Contact } from '../types/crm'
import { delay } from './delay'

const contacts: Contact[] = contactsData
const MOCK_LATENCY_MS = 400


export async function listContacts(): Promise<Contact[]> {
    await delay(MOCK_LATENCY_MS)
    return [...contacts]
}