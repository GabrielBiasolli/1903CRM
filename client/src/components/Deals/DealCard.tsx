import { useState } from "react";
import type { DragEvent } from "react";
import type { DealWithRelations } from "../../types/crm";
import { getDraggedDealId, setDraggedDealId } from "./dragData";

export type DropEdge = "top" | "bottom";

export default function DealCard(props: {
    deal: DealWithRelations;
    onDropOnCard: (draggedDealId: number, edge: DropEdge) => void;
}) {
    const { deal } = props;
    const [isDragging, setIsDragging] = useState(false);
    const [dropEdge, setDropEdge] = useState<DropEdge | null>(null);

    function edgeFromEvent(e: DragEvent<HTMLDivElement>): DropEdge {
        const rect = e.currentTarget.getBoundingClientRect();
        return e.clientY < rect.top + rect.height / 2 ? "top" : "bottom";
    }

    function handleDragStart(e: DragEvent<HTMLDivElement>) {
        setDraggedDealId(e, deal.id);
        setIsDragging(true);
    }

    function handleDragEnd() {
        setIsDragging(false);
    }

    function handleDragOver(e: DragEvent<HTMLDivElement>) {
        // No stopPropagation: the column still needs this event to accept the drop.
        if (isDragging) return;
        setDropEdge(edgeFromEvent(e));
    }

    function handleDragLeave(e: DragEvent<HTMLDivElement>) {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        setDropEdge(null);
    }

    function handleDrop(e: DragEvent<HTMLDivElement>) {
        // Handled here, so the column's own onDrop (which appends to the end) must not run.
        e.preventDefault();
        e.stopPropagation();
        const edge = edgeFromEvent(e);
        setDropEdge(null);
        const draggedId = getDraggedDealId(e);
        if (draggedId === null) return;
        props.onDropOnCard(draggedId, edge);
    }

    // box-shadow instead of border so the indicator doesn't shift the layout.
    const indicator =
        dropEdge === "top"
            ? "shadow-[0_-3px_0_0_#3b82f6]"
            : dropEdge === "bottom"
              ? "shadow-[0_3px_0_0_#3b82f6]"
              : "shadow-sm";

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`cursor-grab rounded-md border border-slate-200 bg-white p-3 active:cursor-grabbing ${indicator} ${
                isDragging ? "opacity-40" : ""
            }`}
        >
            <p className="truncate text-sm font-medium text-slate-900">{deal.title}</p>
            <p className="mt-1 truncate text-xs text-slate-500">{deal.company.name}</p>
            <p className="mt-3 text-sm font-semibold text-slate-900">
                ${deal.value.toLocaleString()}
            </p>
        </div>
    );
}
