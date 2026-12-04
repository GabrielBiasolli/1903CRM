import React from "react";
import { getContactById, updateContactNotes } from "../services/contactService";
import type { ContactWithCompany } from "../types/crm";
import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";

export default function ContactDetail() {
    const params = useParams();
    const id = Number(params.id);
    const [notes, setNotes] = React.useState("");
    const [saving, setSaving] = React.useState(false);
    const [notFound, setNotFound] = React.useState(false);
    const [contact, setContact] = React.useState<ContactWithCompany | null>(null);

    React.useEffect(() => {
        async function fetchContact() {
            setContact(null);
            setNotFound(false);
            try {
                const found = await getContactById(id);
                setContact(found);
                setNotes(found.notes);
            } catch {
                setNotFound(true);
            }
        }
        fetchContact();
    }, [id]);

    async function handleSaveNotes(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaving(true);
        try {
            const updated = await updateContactNotes(id, notes);
            setContact(updated);
        } finally {
            setSaving(false);
        }
    }

    if (notFound) return <NotFound />;
    if (!contact) return <p>Loading...</p>;
    return (
        <div className="space-y-6">
            <header className="flex items-center justify-between gap-4">
                <h1 className="text-2xl font-semibold">{contact?.name}</h1>
            </header>
            <div className="space-y-1 rounded-lg bg-white p-4 shadow-sm">
                <h2>{contact.name}</h2>
                <p className="text-slate-600">
                    Company:{" "}
                    <Link
                        to={`/companies/${contact.company?.id}`}
                        className="font-medium text-blue-600 hover:underline"
                    >
                        {contact.company?.name}
                    </Link>
                </p>
                <p className="text-slate-600">Role: {contact.role}</p>
                <p className="text-slate-600">Email: {contact.email}</p>
            </div>
            <form onSubmit={handleSaveNotes} className="flex flex-col gap-2">
                <label htmlFor="contact-notes" className="font-medium">
                    Notes
                </label>
                <textarea
                    id="contact-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Enter notes here..."
                    className="w-full rounded-md border border-slate-300 bg-white p-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:outline-none"
                />
                <button
                    type="submit"
                    disabled={saving || notes === contact?.notes}
                    className="cursor-pointer self-start rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {saving ? "Saving..." : "Save notes"}
                </button>
            </form>
        </div>
    );
}
