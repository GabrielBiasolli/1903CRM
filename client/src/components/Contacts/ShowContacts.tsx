import { Link } from "react-router-dom";
import type { ContactWithCompany } from "../../types/crm";

export default function ShowContacts(props: { clist: ContactWithCompany[] }) {
    return (
        <table className="w-full border-collapse overflow-hidden rounded-lg bg-white text-left text-sm shadow-sm">
            <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                <Link to="/contacts/new">New Contact</Link>
            </button>
            <thead className="bg-slate-100 text-slate-600">
                <tr>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Company</th>
                </tr>
            </thead>
            <tbody>
                {props.clist.map((contact) => (
                    <tr key={contact.id} className="border-t border-slate-200 hover:bg-slate-50">
                        <td className="px-4 py-3">
                            <Link
                                to={`/contacts/${contact.id}`}
                                className="font-medium text-blue-600 hover:underline"
                            >
                                {contact.name}
                            </Link>
                        </td>
                        <td className="px-4 py-3">{contact.company.name}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
