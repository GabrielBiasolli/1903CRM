import { listContacts } from "../services/contactService";
import React from "react";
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
            <h1>Contacts page</h1>
            <ShowContacts clist={contacts}></ShowContacts>
        </div>
    );
}
