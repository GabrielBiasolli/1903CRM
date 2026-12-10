import type { DealStage, DealWithRelations } from "../../types/crm";
import DealColumn from "./DealColumn";

const STAGES: { stage: DealStage; label: string }[] = [
    { stage: "lead", label: "Lead" },
    { stage: "contact", label: "Contact" },
    { stage: "proposal", label: "Proposal" },
    { stage: "won", label: "Won" },
    { stage: "lost", label: "Lost" },
];

export default function DealBoard(props: {
    deals: DealWithRelations[];
    onMoveDeal: (dealId: number, stage: DealStage, beforeDealId: number | null) => void;
}) {
    return (
        <div className="flex gap-4 overflow-x-auto pb-2">
            {STAGES.map(({ stage, label }) => (
                <DealColumn
                    key={stage}
                    stage={stage}
                    label={label}
                    deals={props.deals.filter((deal) => deal.stage === stage)}
                    onMoveDeal={props.onMoveDeal}
                />
            ))}
        </div>
    );
}
