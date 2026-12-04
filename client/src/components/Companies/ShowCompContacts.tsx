import { Link } from "react-router";
import type { Contact } from "../../types/crm";

export default function ShowCompContacts(props: { clist: Contact[] }) {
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
                        <td className="px-4 py-3">
                            <Link
                                to={`/contacts/${contact.id}`}
                                className="font-medium text-blue-600 hover:underline"
                            >
                                {contact.name}
                            </Link>
                        </td>
                        <td className="px-4 py-3">{contact.email}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
