export type Company = {
    id: number;
    name: string;
    sector: string;
    address: string;
    notes: string;
};

export type Contact = {
    id: number;
    name: string;
    role: string;
    email: string;
    phone: string;
    company_id: number;
    notes: string;
};

export type ContactWithCompany = Contact & { company: Company };

export type CompanyWithContacts = Company & { contacts: Contact[] };
