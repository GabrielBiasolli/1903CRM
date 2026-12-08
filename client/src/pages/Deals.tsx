import { useEffect, useState } from "react";
import { listDeals } from "../services/dealService";
import type { DealWithRelations } from "../types/crm";

export default function Deals() {
    const [deals, setDeals] = useState<DealWithRelations[]>([]);

    useEffect(() => {
        async function fetchDeals() {
            const dealList = await listDeals();
            setDeals(dealList);
        }
        fetchDeals();
        document.title = "Deals - CRM";
    }, []);

    return (
        <div className="space-y-2">
            <h1>Deals Page</h1>
            {deals.map((deal) => (
                <div key={deal.id} className="border p-2">
                    <p>
                        {deal.title} - {deal.company.name} - {deal.value} - {deal.stage}
                    </p>
                </div>
            ))}
        </div>
    );
}
