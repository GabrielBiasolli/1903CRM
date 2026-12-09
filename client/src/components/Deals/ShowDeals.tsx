import type { DealWithRelations } from "../../types/crm";

export default function ShowDeals(props: { dlist: DealWithRelations[] }) {
    return (
        <table className="w-full border-collapse overflow-hidden rounded-lg bg-white text-left text-sm shadow-sm">
            <thead className="bg-slate-100 text-slate-600">
                <tr>
                    <th className="px-4 py-3 font-medium">Title</th>
                    <th className="px-4 py-3 font-medium">Company</th>
                    <th className="px-4 py-3 font-medium">Value</th>
                    <th className="px-4 py-3 font-medium">Stage</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
                {props.dlist.map((deal) => (
                    <tr key={deal.id} className="hover:bg-slate-100">
                        <td className="px-4 py-3">{deal.title}</td>
                        <td className="px-4 py-3">{deal.company.name}</td>
                        <td className="px-4 py-3">${deal.value.toLocaleString()}</td>
                        <td className="px-4 py-3">{deal.stage}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
