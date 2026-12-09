import { useEffect, useState } from "react";
import { listDeals } from "../services/dealService";
import type { DealWithRelations } from "../types/crm";
import ShowDeals from "../components/Deals/ShowDeals";

export default function Deals() {
    const [deals, setDeals] = useState<DealWithRelations[]>([]);

    useEffect(() => {
        async function fetchDeals() {
            try {
                const dealList = await listDeals();
                setDeals(dealList);
            } catch (error) {
                console.error("Error fetching deals:", error);
            }
        }
        fetchDeals();
        document.title = "Deals - CRM";
    }, []);

    return (
        <div className="space-y-2">
            <h1>Deals Page</h1>

            <ShowDeals dlist={deals} />
        </div>
    );
}
