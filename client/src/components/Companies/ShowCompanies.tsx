import type { Company } from "../../types/crm";
import { Link } from "react-router-dom";

export default function ShowCompanies(props: { clist: Company[] }) {
    return (
        <table className="w-full border-collapse overflow-hidden rounded-lg bg-white text-left text-sm shadow-sm">
            <thead className="bg-slate-100 text-slate-600">
                <tr>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Sector</th>
                </tr>
            </thead>
            <tbody>
                {props.clist.map((company) => (
                    <tr key={company.id} className="border-t border-slate-200 hover:bg-slate-50">
                        <td className="px-4 py-3">
                            <Link
                                to={`/companies/${company.id}`}
                                className="font-medium text-blue-600 hover:underline"
                            >
                                {company.name}
                            </Link>
                        </td>
                        <td className="px-4 py-3">{company.sector}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
