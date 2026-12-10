import { useState } from "react";
import type { DragEvent } from "react";
import type { DealStage, DealWithRelations } from "../../types/crm";
import DealCard from "./DealCard";
import type { DropEdge } from "./DealCard";
import { getDraggedDealId } from "./dragData";

export default function DealColumn(props: {
    stage: DealStage;
    label: string;
    deals: DealWithRelations[];
    onMoveDeal: (dealId: number, stage: DealStage, beforeDealId: number | null) => void;
}) {
    const [isOver, setIsOver] = useState(false);
    const total = props.deals.reduce((sum, deal) => sum + deal.value, 0);

    function handleDragOver(e: DragEvent<HTMLElement>) {
        // Without preventDefault the browser refuses the drop and onDrop never fires.
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        setIsOver(true);
    }

    function handleDragLeave(e: DragEvent<HTMLElement>) {
        // dragleave also fires when the cursor enters a child (a card); ignore those.
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        setIsOver(false);
    }

    // Dropped on the column itself (header, padding, empty space): goes to the end.
    function handleDrop(e: DragEvent<HTMLElement>) {
        e.preventDefault();
        setIsOver(false);
        const dealId = getDraggedDealId(e);
        if (dealId === null) return;
        props.onMoveDeal(dealId, props.stage, null);
    }

    // Dropped on a card: the card stopped the event, so the column must clean up itself.
    function handleDropOnCard(draggedDealId: number, targetDealId: number, edge: DropEdge) {
        setIsOver(false);
        let beforeDealId: number | null = targetDealId;
        if (edge === "bottom") {
            const targetIndex = props.deals.findIndex((deal) => deal.id === targetDealId);
            beforeDealId = props.deals[targetIndex + 1]?.id ?? null;
        }
        props.onMoveDeal(draggedDealId, props.stage, beforeDealId);
    }

    return (
        <section
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`flex min-w-64 flex-1 flex-col self-start rounded-lg ring-2 transition-colors ${
                isOver ? "bg-blue-50 ring-blue-400" : "bg-slate-100 ring-transparent"
            }`}
        >
            <header className="flex items-baseline justify-between px-3 pt-3 pb-2">
                <h2 className="text-sm font-semibold text-slate-700">
                    {props.label}
                    <span className="ml-2 font-normal text-slate-500">{props.deals.length}</span>
                </h2>
                <span className="text-xs text-slate-500">${total.toLocaleString()}</span>
            </header>

            <div className="flex min-h-24 flex-col gap-2 p-2">
                {props.deals.map((deal) => (
                    <DealCard
                        key={deal.id}
                        deal={deal}
                        onDropOnCard={(draggedId, edge) =>
                            handleDropOnCard(draggedId, deal.id, edge)
                        }
                    />
                ))}
            </div>
        </section>
    );
}
