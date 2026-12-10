import type { DealStage } from "../types/crm";

/**
 * Pure helper: returns a NEW list with the deal moved to `stage`, placed right before
 * `beforeDealId` (or at the end when null). The order of the array is the order of the
 * cards inside each column. Returns the same list when there is nothing to do.
 */
export function placeDeal<T extends { id: number; stage: DealStage }>(
    list: T[],
    dealId: number,
    stage: DealStage,
    beforeDealId: number | null,
): T[] {
    const moving = list.find((deal) => deal.id === dealId);
    if (!moving || dealId === beforeDealId) return list;

    const rest = list.filter((deal) => deal.id !== dealId);
    const moved = { ...moving, stage };
    const index = beforeDealId === null ? -1 : rest.findIndex((deal) => deal.id === beforeDealId);

    if (index === -1) return [...rest, moved];
    return [...rest.slice(0, index), moved, ...rest.slice(index)];
}
