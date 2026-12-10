import { useEffect, useState } from "react";
import { listDeals, moveDeal } from "../services/dealService";
import { placeDeal } from "../utils/placeDeal";
import type { DealStage, DealWithRelations } from "../types/crm";
import DealBoard from "../components/Deals/DealBoard";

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

    async function handleMoveDeal(
        dealId: number,
        stage: DealStage,
        beforeDealId: number | null,
    ) {
        const next = placeDeal(deals, dealId, stage, beforeDealId);
        if (next === deals) return; // nothing changed (dropped on itself)

        const previous = deals;
        setDeals(next); // optimistic: the card moves right away
        try {
            await moveDeal(dealId, stage, beforeDealId);
        } catch (error) {
            console.error("Error moving deal:", error);
            setDeals(previous); // rollback
        }
    }

    return (
        <div className="space-y-2">
            <h1>Deals Page</h1>

            {/* Break out of the max-w-5xl <main> in App.tsx so the board can use the full window */}
            <div className="relative left-1/2 w-[95vw] -translate-x-1/2">
                <DealBoard deals={deals} onMoveDeal={handleMoveDeal} />
            </div>
        </div>
    );
}
