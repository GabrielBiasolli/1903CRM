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

export type DealStage = "lead" | "contact" | "proposal" | "won" | "lost";

export type Deal = {
    id: number;
    title: string;
    value: number;
    stage: DealStage;
    company_id: number;
    contact_id: number;
    notes: string;
    created_at: string;
    expected_close_date: string | null;
    updated_at: string;
    closed_at: string | null;
};

export type DealWithRelations = Deal & { company: Company; contact: Contact };
