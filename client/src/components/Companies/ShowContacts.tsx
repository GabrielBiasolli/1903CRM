import type { Contact } from "../../types/crm";

export default function ShowContacts(props: { clist: Contact[] }) {
    return (
        <table className="w-full border-collapse overflow-hidden rounded-lg bg-white text-left text-sm shadow-sm">
            <thead className="bg-slate-100 text-slate-600">
                <tr>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Email</th>
                </tr>
            </thead>
            <tbody>
                {props.clist.map((contact) => (
                    <tr key={contact.id} className="border-t border-slate-200">
                        <td className="px-4 py-3">{contact.name}</td>
                        <td className="px-4 py-3">{contact.email}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}