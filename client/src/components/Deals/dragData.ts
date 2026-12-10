import type { DragEvent } from "react";

// dataTransfer only stores strings, so the deal id goes in and out as text.
export function setDraggedDealId(e: DragEvent, dealId: number) {
    e.dataTransfer.setData("text/plain", String(dealId));
    e.dataTransfer.effectAllowed = "move";
}

export function getDraggedDealId(e: DragEvent): number | null {
    const id = Number(e.dataTransfer.getData("text/plain"));
    return Number.isInteger(id) ? id : null;
}
