import type { Metadata } from "next";
import MatchOverviewContent from "@/components/match-overview/MatchOverviewContent";

export const metadata: Metadata = {
    title: "Match Overview | Valorant Analytics",
};

export default function MatchOverviewPage() {
    return (
        <div className="flex w-full flex-1 flex-col">
            <MatchOverviewContent />
        </div>
    );
}
