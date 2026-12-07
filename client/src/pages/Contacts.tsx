import { listContacts } from "../services/contactService";
import React from "react";
import { Link } from "react-router-dom";
import ShowContacts from "../components/Contacts/ShowContacts";
import type { ContactWithCompany } from "../types/crm";

export default function Contacts() {
    const [contacts, setContacts] = React.useState<ContactWithCompany[]>([]);

    React.useEffect(() => {
        async function fetchContacts() {
            let mock = await listContacts();
            setContacts(mock);
        }
        fetchContacts();
    }, []);

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
                <h1>Contacts page</h1>
                <Link
                    to="/contacts/new"
                    className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    New Contact
                </Link>
            </div>
            <ShowContacts clist={contacts}></ShowContacts>
        </div>
    );
}
