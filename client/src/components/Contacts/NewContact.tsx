import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { listCompanies } from "../../services/companyService";
import type { Company, Contact } from "../../types/crm";
import { createContact } from "../../services/contactService";

const labelClass = "mb-1 block text-sm font-medium text-slate-700";
const inputClass =
    "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500";

export default function NewContact() {
    return (
        <div className="mx-auto max-w-lg space-y-6">
            <div className="space-y-1">
                <h1>New Contact</h1>
                <p className="text-sm text-slate-600">Add a person and link them to a company.</p>
            </div>
            <NewContactForm />
        </div>
    );
}

function NewContactForm() {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loadingCompanies, setLoadingCompanies] = useState(true);
    const [companiesError, setCompaniesError] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaving(true);
        setError(null);
        const createdContact: Omit<Contact, "id"> = {
            name: event.currentTarget.contactname.value as string,
            role: event.currentTarget.contactrole.value as string,
            email: event.currentTarget.email.value as string,
            phone: event.currentTarget.phone.value as string,
            company_id: parseInt(event.currentTarget.company.value),
            notes: event.currentTarget.notes.value as string,
        };
        try {
            const created = await createContact(createdContact);
            navigate(`/contacts/${created.id}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error creating contact");
        } finally {
            setSaving(false);
        }
    }

    useEffect(() => {
        async function load() {
            try {
                setCompanies(await listCompanies());
            } catch {
                setCompaniesError(true);
            } finally {
                setLoadingCompanies(false);
            }
        }
        load();
    }, []);

    let companyPlaceholder = "Select a company";
    if (loadingCompanies) companyPlaceholder = "Loading companies...";
    else if (companiesError) companyPlaceholder = "Could not load companies";
    else if (companies.length === 0) companyPlaceholder = "No companies yet";

    return (
        <form className="space-y-5 rounded-lg bg-white p-6 shadow-sm" onSubmit={handleSubmit}>
            {error && (
                <div className="rounded-md bg-red-100 p-4">
                    <p className="text-sm text-red-700">{error}</p>
                </div>
            )}
            <div>
                <label htmlFor="contactname" className={labelClass}>
                    Name
                </label>
                <input
                    type="text"
                    id="contactname"
                    name="contactname"
                    required
                    placeholder="Jane Doe"
                    className={inputClass}
                />
            </div>

            <div>
                <label htmlFor="contactrole" className={labelClass}>
                    Role
                </label>
                <input
                    type="text"
                    id="contactrole"
                    name="contactrole"
                    required
                    placeholder="Head of Procurement"
                    className={inputClass}
                />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="email" className={labelClass}>
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="jane@company.com"
                        className={inputClass}
                    />
                </div>
                <div>
                    <label htmlFor="phone" className={labelClass}>
                        Phone
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        placeholder="+55 11 91234-5678"
                        className={inputClass}
                    />
                </div>
            </div>

            <div>
                <label htmlFor="company" className={labelClass}>
                    Company
                </label>
                <select
                    id="company"
                    name="company"
                    required
                    defaultValue=""
                    disabled={loadingCompanies || companiesError || companies.length === 0}
                    className={inputClass}
                >
                    <option value="" disabled>
                        {companyPlaceholder}
                    </option>
                    {companies.map((company) => (
                        <option key={company.id} value={company.id}>
                            {company.name}
                        </option>
                    ))}
                </select>
                {!loadingCompanies && !companiesError && companies.length === 0 && (
                    <p className="mt-1 text-xs text-slate-500">
                        Create a company first on the{" "}
                        <Link to="/companies" className="font-medium text-blue-600 hover:underline">
                            Companies
                        </Link>{" "}
                        page.
                    </p>
                )}
            </div>
            <div>
                <label htmlFor="notes" className={labelClass}>
                    Notes
                </label>
                <textarea
                    id="notes"
                    name="notes"
                    placeholder="Additional information about the contact"
                    className={inputClass}
                />
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-200 pt-5">
                <Link
                    to="/contacts"
                    className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                    Cancel
                </Link>
                <button
                    type="submit"
                    className="cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={saving}
                >
                    {saving ? "Creating..." : "Create Contact"}
                </button>
            </div>
        </form>
    );
}
